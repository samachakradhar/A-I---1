import re

with open('frontend/portal.html', 'r', encoding='utf-8') as f:
    text = f.read()

pattern = r'<!-- Multi-Theme Selector Dropdown -->\s*<div class="theme-picker-wrap" id="themePickerWrap">[\s\S]*?</div>\s*</div>'
replacement = """<!-- Theme Switcher: Dark & Light Modes Only -->
                <div class="theme-switch-container" id="themeSwitchContainer">
                    <button type="button" class="theme-switch-btn active" id="btnThemeDark" onclick="setTheme('dark')" title="Switch to Dark Mode">
                        <span class="theme-switch-icon">🌙</span>
                        <span class="theme-switch-text">Dark</span>
                    </button>
                    <button type="button" class="theme-switch-btn" id="btnThemeLight" onclick="setTheme('light')" title="Switch to Light Mode">
                        <span class="theme-switch-icon">☀️</span>
                        <span class="theme-switch-text">Light</span>
                    </button>
                </div>"""

text, count = re.subn(pattern, replacement, text)
print(f"Substitutions made: {count}")
with open('frontend/portal.html', 'w', encoding='utf-8') as f:
    f.write(text)
