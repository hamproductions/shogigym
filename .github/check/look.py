import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

base, out = sys.argv[1], Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
START = 'lnsgkgsnl/1r5b1/ppppppppp/9/9/9/PPPPPPPPP/1B5R1/LNSGKGSNL b - 1'
MAIN, SAVED = ['7g7f', '3c3d', '2g2f', '8c8d'], ['7g7f', '8c8d', '2g2f']
def tree(*lines):
    root = {'usi': '', 'children': []}
    for line in lines:
        node = root
        for usi in line:
            node = next((c for c in node['children'] if c['usi'] == usi), None) or (node['children'].append({'usi': usi, 'children': []}), node['children'][-1])[1]
    return root
games = [
    {'id': 'A', 'title': 'Game A', 'savedAt': 1766000000000, 'start': START, 'moves': MAIN, 'tree': tree(MAIN, SAVED), 'userSide': 'sente', 'role': 'mine'},
    {'id': 'B', 'title': 'Game B', 'savedAt': 1766000000000, 'start': START, 'moves': ['2g2f', '8c8d', '2f2e', '8d8e'], 'userSide': 'sente', 'role': 'mine'},
]
LINES = """() => { const game = JSON.parse(localStorage.getItem('joseki-practice:games:v1')).find((g) => g.id === 'A'); const out = [];
  const walk = (n, p) => n.children.length ? n.children.forEach((c) => walk(c, [...p, c.usi])) : p.length && out.push(p.join(' ')); if (game?.tree) walk(game.tree, []); return out; }"""
found = {}

def open_page(browser, path, seed):
    context = browser.new_context(viewport={'width': 1280, 'height': 860}, locale='en-US', service_workers='block')
    context.route('**/*', lambda route: route.continue_() if route.request.method in ('GET', 'HEAD') else route.abort())
    context.add_init_script(f"if (!localStorage.getItem('seeded')) for (const [k, v] of Object.entries({json.dumps({**seed, 'seeded': '1', 'joseki-practice:level:v1': 'new'})})) localStorage.setItem(k, v);")
    page = context.new_page()
    page.set_default_timeout(25000)
    page.on('pageerror', lambda e: print('PAGE ERROR', str(e)[:200]))
    page.goto(base + path)
    return page

def variations(browser):
    page = open_page(browser, 'analyze', {'joseki-practice:games:v1': json.dumps(games)})
    page.locator('#board-keys').wait_for(state='attached')
    page.wait_for_timeout(4000)
    page.evaluate("""(text) => { const data = new DataTransfer(); data.setData('text', text); document.body.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true })); }""", 'position startpos moves ' + ' '.join(MAIN))
    page.wait_for_timeout(1200)
    page.screenshot(path=out / 'pasted.png')
    page.locator('body').click(position={'x': 2, 'y': 2})
    for _ in range(2): page.keyboard.press('ArrowRight'); page.wait_for_timeout(300)
    page.evaluate("document.getElementById('board-keys').focus()")
    def press(file, rank, at):
        for _ in range(abs(file - at[0])): page.keyboard.press('ArrowLeft' if file > at[0] else 'ArrowRight')
        for _ in range(abs(rank - at[1])): page.keyboard.press('ArrowDown' if rank > at[1] else 'ArrowUp')
        page.keyboard.press('Enter'); page.wait_for_timeout(400)
        return file, rank
    at = press(6, 7, (5, 5))
    press(6, 6, at)
    page.wait_for_timeout(700)
    page.screenshot(path=out / 'variation.png')
    page.get_by_role('button', name='Open', exact=True).first.click()
    page.wait_for_timeout(1500)
    page.screenshot(path=out / 'library.png')
    page.get_by_text('Game B').first.click()
    page.wait_for_timeout(1200)
    found['lines of game A after a paste, a new variation and another game'] = page.evaluate(LINES)
    page.screenshot(path=out / 'list.png')
    page.get_by_role('button', name='Open', exact=True).first.click()
    page.wait_for_timeout(1000)
    page.get_by_text('Game A').first.click()
    page.wait_for_timeout(1000)
    page.get_by_role('tab', name='Moves').first.click()
    page.wait_for_timeout(1000)
    page.screenshot(path=out / 'game-a.png')

def taikyoku(browser):
    page = open_page(browser, 'taikyoku', {})
    length = lambda: page.evaluate("JSON.parse(localStorage.getItem('joseki-practice:taikyoku:v1') ?? '{\"moves\":[]}').moves.length")
    page.wait_for_timeout(6000)
    def play(nth):
        page.keyboard.press('Control+k'); page.wait_for_timeout(400)
        page.keyboard.type('→'); page.wait_for_timeout(400)
        for _ in range(nth): page.keyboard.press('ArrowDown')
        page.keyboard.press('Enter'); page.wait_for_timeout(500)
    for turn in range(8):
        page.get_by_text('Your move').first.wait_for()
        if length() >= 4: break
        before = length()
        play(turn)
        for _ in range(30):
            if length() >= before + 2: break
            page.wait_for_timeout(500)
    found['taikyoku, moves played'] = length()
    cursor = lambda: page.evaluate("JSON.parse(localStorage.getItem('joseki-practice:taikyoku:v1')).cursor")
    for want in (3, 2):
        page.keyboard.press('ArrowLeft')
        for _ in range(20):
            if cursor() == want: break
            page.wait_for_timeout(500)
    page.wait_for_timeout(1500)
    found['taikyoku, looking at move'] = cursor()
    moves = lambda: page.evaluate("JSON.parse(localStorage.getItem('joseki-practice:taikyoku:v1')).moves")
    before = moves()
    play(4)
    page.wait_for_timeout(1500)
    asked = page.get_by_role('alertdialog')
    found['taikyoku, a move while looking back asks'] = asked.inner_text().replace('\n', ' | ') if asked.count() else False
    page.screenshot(path=out / 'taikyoku.png')
    page.wait_for_timeout(3000)
    after = moves()
    found['taikyoku, moves of the game that are still there'] = f"{sum(1 for a, b in zip(before, after) if a == b)} of {len(before)}"

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome', args=['--mute-audio', '--enable-unsafe-swiftshader'])
    for step in ([variations, taikyoku] if len(sys.argv) < 4 else [globals()[sys.argv[3]]]):
        try: step(browser)
        except Exception as error: print('STEP FAILED', step.__name__, str(error)[:500])
    browser.close()
for key, value in found.items(): print(key, ':', value)
