
import streamlit as st
from pathlib import Path

st.set_page_config(
    page_title="Les 2 Loubards Sucrés",
    layout="wide"
)

dossier = Path(__file__).parent

html = (dossier / "index.html").read_text(encoding="utf-8")

html = html.replace(
    'href="style.css"',
    'href="/app/static/style.css"'
)

html = html.replace(
    'src="script.js"',
    'src="/app/static/script.js"'
)

st.components.v1.html(html, height=1800, scrolling=True)
