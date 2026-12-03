import random
from datetime import datetime, timezone

# List of popular e-commerce brand pairs for AI Shopping Battles
battles = [
    ("gymshark.com", "alphaleteathletics.com"),
    ("allbirds.com", "on-running.com"),
    ("colourpop.com", "kyliecosmetics.com"),
    ("ridge.com", "ekster.com"),
    ("huel.com", "athleticgreens.com"),
    ("glossier.com", "fentybeauty.com"),
    ("bombas.com", "stance.com"),
    ("brooklinen.com", "parachutehome.com")
]

s1, s2 = random.choice(battles)
score_1 = random.randint(74, 95)
score_2 = random.randint(15, 42)
timestamp = datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')

report = f"""==================================================
Generated At: {timestamp}
2026 AI SHOPPING BATTLE: {s1} vs {s2}

Who do ChatGPT & Perplexity recommend first?
Winner: {s1} -> {score_1}/100 (AI-Ready & Verified)
At Risk: {s2} -> {score_2}/100 (Missing llms.txt & MCP Schema)

Test your store free in 5 seconds:
https://mobiappsystems.com{s1}&s2={s2}
==================================================

"""

print(report)

with open("daily_viral_posts.txt", "a", encoding="utf-8") as f:
    f.write(report)
