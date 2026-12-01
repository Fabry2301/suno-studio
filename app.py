"""Suno Studio: interfaccia web locale per generare prompt musicali e testi.

Avvio:  python app.py   ->  http://127.0.0.1:5000
"""

from flask import Flask, jsonify, render_template, request

from suno_tool.lyrics import (
    LyricsError,
    LyricsRequest,
    full_manual_prompt,
    generate_lyrics,
    has_credentials,
)
from suno_tool.music import GENRES, MOODS, VOCALS, MusicRequest, generate_music_prompt

app = Flask(__name__)


def _int_or_none(value):
    try:
        return int(value) if value not in (None, "") else None
    except (TypeError, ValueError):
        return None


@app.get("/")
def index():
    return render_template(
        "index.html",
        genres=GENRES,
        moods=MOODS,
        vocals=list(VOCALS.keys()),
        api_ready=has_credentials(),
    )


@app.post("/api/music")
def api_music():
    data = request.get_json(force=True) or {}
    req = MusicRequest(
        genre=data.get("genre", "pop"),
        mood=data.get("mood", "malinconico"),
        vocals=data.get("vocals", "femminile"),
        boldness=_int_or_none(data.get("boldness")) or 2,
        era=data.get("era", ""),
        bpm=_int_or_none(data.get("bpm")),
        extra=data.get("extra", ""),
        seed=_int_or_none(data.get("seed")),
    )
    return jsonify(generate_music_prompt(req).to_dict())


@app.post("/api/lyrics")
def api_lyrics():
    data = request.get_json(force=True) or {}
    theme = (data.get("theme") or "").strip()
    if not theme:
        return jsonify({"error": "Scrivi un tema per la canzone."}), 400

    req = LyricsRequest(
        theme=theme,
        language=data.get("language", "it"),
        mood=data.get("mood", ""),
        point_of_view=data.get("point_of_view", ""),
        images=data.get("images", ""),
        avoid=data.get("avoid", ""),
        structure=data.get("structure") or [],
        music_style=data.get("music_style", ""),
    )

    if data.get("manual") or not has_credentials():
        return jsonify({"manual": True, "prompt": full_manual_prompt(req)})

    try:
        return jsonify(generate_lyrics(req))
    except LyricsError as e:
        return jsonify({"error": str(e)}), 502


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
