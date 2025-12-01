
import streamlit as st
import time
from PIL import Image

# 1. SETUP
st.set_page_config(
    page_title="Project Darpana",
    page_icon="✏️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 2. THE "GENIUS DOODLE" CSS (Navy, Yellow, Green)
st.markdown("""
    <style>
    /* IMPORT HANDWRITTEN FONT */
    @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap');

    /* APPLY FONT GLOBALLY */
    html, body, [class*="css"] {
        font-family: 'Patrick Hand', cursive;
        font-size: 20px;
    }

    /* DEEP NAVY BACKGROUND */
    .stApp {
        background-color: #0a192f;
        background-image: radial-gradient(#112240 1px, transparent 1px);
        background-size: 20px 20px; /* Graph paper effect */
        color: #e6f1ff;
    }

    /* SIDEBAR (Slightly Lighter Navy) */
    section[data-testid="stSidebar"] {
        background-color: #112240;
        border-right: 2px solid #f1c40f;
    }

    /* YELLOW HEADERS (Doodle Style) */
    h1, h2, h3 {
        color: #f1c40f !important;
        text-shadow: 2px 2px #000000;
        letter-spacing: 1px;
    }

    /* THE YELLOW "HIGHLIGHTER" BUTTON */
    .stButton>button {
        background-color: #f1c40f;
        color: #0a192f;
        border: 2px solid #0a192f;
        border-radius: 255px 15px 225px 15px/15px 225px 15px 255px; /* Sketchy border */
        height: 60px;
        font-weight: bold;
        font-size: 24px;
        box-shadow: 4px 4px 0px #000000; /* Comic shadow */
        transition: all 0.2s;
    }
    .stButton>button:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0px #2ecc71; /* Green shadow on hover */
        background-color: #f39c12;
        color: white;
    }

    /* INPUT BOXES */
    .stTextInput>div>div>input {
        background-color: #112240;
        color: #f1c40f;
        border: 2px dashed #f1c40f;
        border-radius: 10px;
    }

    /* SUCCESS BOX (Green Sketch) */
    .stSuccess {
        background-color: rgba(46, 204, 113, 0.2);
        border: 2px solid #2ecc71;
        color: #2ecc71;
        border-radius: 15px;
    }
    
    /* CARDS */
    .css-1r6slb0 {
        background: #112240;
        border: 2px solid #f1c40f;
        box-shadow: 5px 5px 0px #000;
    }
    </style>
""", unsafe_allow_html=True)

# 3. SIDEBAR (The Toolbelt)
with st.sidebar:
    st.markdown("# ✏️ Darpana")
    st.markdown("### The Genius Notebook")
    st.markdown("---")
    
    st.markdown("**ENGINE STATUS**")
    col1, col2 = st.columns(2)
    col1.metric("Vision", "ON", delta_color="normal")
    col2.metric("Logic", "ON", delta_color="normal")
    
    st.info("System: Online")
    st.warning("Mode: Prototype")

# 4. MAIN LAYOUT
c1, c2 = st.columns([1.5, 2])

with c1:
    st.markdown("## 1. Input Problem")
    st.markdown("Upload your handwritten derivation here. Don't worry if it's messy.")
    
    # Custom File Uploader
    uploaded = st.file_uploader("Drop Image Here", type=['png', 'jpg'])
    
    # Subject Selection (Pill style)
    subject = st.select_slider(
        "Select The Guru Engine:",
        options=["Samanta (Physics)", "Bhaskara (Math)", "Nagarjuna (Chem)"]
    )
    
    voice_input = st.text_input("📝 Add a Note (Hinglish/Odia):", "Sir, check this step...")

    # THE BIG BUTTON
    st.markdown("##")
    if st.button("🚀 RUN LOGIC CHECK"):
        st.session_state['run'] = True

with c2:
    if 'run' in st.session_state:
        st.markdown("## 2. The Mirror (Darpana)")
        
        # Simulated Backend Delay
        with st.spinner("✏️ Dristi is sketching the logic path..."):
            time.sleep(1.5)
        
        # RESULT CARD
        st.success("✅ **LOGIC VERIFIED**")
        
        st.markdown("""
        <div style="background-color: #112240; padding: 20px; border-radius: 10px; border: 2px dashed #2ecc71;">
            <h3 style="color: #2ecc71 !important;">Siddhanta Analysis:</h3>
            <p style="color: white;">The derivation holds true under Newtonian Mechanics.</p>
            <p style="color: #f1c40f;"><strong>Core Axiom Used:</strong> F = d(mv)/dt</p>
        </div>
        """, unsafe_allow_html=True)
        
        st.markdown("### 🗣️ Samvad says:")
        st.info("🤖 "Sab thik achi! Your integration limits are correct."")
        
        # Show Code Proof
        with st.expander("See Lean 4 Proof Code"):
            st.code("theorem newton_valid : F = m * a := by simp", language="lean")

    else:
        # Placeholder Doodles
        st.markdown("""
        <div style="text-align: center; color: #555; padding-top: 50px;">
            <h3>Waiting for input...</h3>
            <p>( The Logic Engine is sleeping )</p>
        </div>
        """, unsafe_allow_html=True)

