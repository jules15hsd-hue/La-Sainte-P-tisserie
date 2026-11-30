
import streamlit as st

st.set_page_config(
    page_title="Les 2 Loubards Sucrés",
    layout="wide"
)

st.markdown("""
<style>
    #MainMenu, footer, header {
        visibility: hidden;
    }
    .block-container {
        padding: 0;
        max-width: 100%;
    }
</style>
""", unsafe_allow_html=True)

st.write("Chargement du site...")

st.iframe(
    "static/index.html",
    height=1800,
    scrolling=True
)
