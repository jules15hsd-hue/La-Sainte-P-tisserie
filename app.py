
import streamlit as st

st.set_page_config(
    page_title="Les 2 Loubards Sucrés",
    layout="wide",
    initial_sidebar_state="collapsed"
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

st.iframe(
    "/app/static/index.html",
    height=1800,
    width="stretch"
)
