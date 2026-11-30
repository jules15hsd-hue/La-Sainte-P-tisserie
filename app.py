
import streamlit as st
from pathlib import Path

st.set_page_config(page_title="Test")

fichier = Path(__file__).parent / "index.html"

st.title("Test du site")

if fichier.exists():
    st.success("index.html est bien trouvé !")
    st.code(fichier.read_text(encoding="utf-8")[:1000], language="html")
else:
    st.error("index.html est introuvable !")
