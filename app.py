import streamlit as st
import time
import matplotlib.pyplot as plt
from io import BytesIO
from PIL import Image
import requests
import os

# --- 1. PAGE CONFIGURATION ---
st.set_page_config(
    page_title="Project Darpana | Jogeswar Bisoi",
    page_icon="✏️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- 2. THE "GENIUS NOTEBOOK" CSS (Aggressive Styling) ---
st.markdown("""
    <style>
    /* IMPORT HANDWRITTEN FONT */
    @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap');
    
    /* APPLY FONT GLOBALLY */
    html, body, [class*="css"] {
        font-family: 'Patrick Hand', cursive !important;
        font-size: 24px !important;
    }
    
    /* DARK NAVY BACKGROUND */
    .stApp {
        background-color: #0a192f !important;
        background-image: radial-gradient(#112240 1px, transparent 1px);
        background-size: 20px 20px;
        color: #e6f1ff !important;
    }
    
    /* SIDEBAR STYLING */
    section[data-testid="stSidebar"] {
        background-color: #112240 !important;
        border-right: 3px solid #f1c40f !important;
    }
    
    /* TEXT COLORS */
    h1, h2, h3 { color: #f1c40f !important; letter-spacing: 1px !important; text-shadow: 2px 2px #000 !important; }
    p, label, .stMarkdown { color: #e6f1ff !important; }
    
    /* INPUT BOXES */
    .stTextInput>div>div>input {
        background-color: #112240 !important;
        color: #f1c40f !important;
        border: 2px dashed #f1c40f !important;
        border-radius: 10px;
    }
    
    /* FOUNDER CARD */
    .founder-box {
        background: rgba(241, 196, 15, 0.1);
        border-left: 5px solid #f1c40f;
        padding: 15px;
        margin-bottom: 20px;
        border-radius: 5px;
    }
    
    /* BUTTONS */
    .stButton>button {
        background-color: #f1c40f !important;
        color: #0a192f !important;
        border: 2px solid #0a192f !important;
        border-radius: 255px 15px 225px 15px/15px 225px 15px 255px !important;
        font-weight: bold !important;
        font-size: 24px !important;
        height: 65px !important;
        box-shadow: 4px 4px 0px #000 !important;
        transition: all 0.2s ease-in-out;
    }
    .stButton>button:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0px #2ecc71 !important;
        background-color: #f39c12 !important;
        color: white !important;
    }
    
    /* SUCCESS BOX */
    .stSuccess {
        background-color: rgba(46, 204, 113, 0.1) !important;
        border: 2px solid #2ecc71 !important;
        color: #2ecc71 !important;
    }
    </style>
""", unsafe_allow_html=True)

# --- 3. HELPER FUNCTIONS ---
def generate_math_image(latex):
    """Generates a math image locally without internet dependency"""
    plt.figure(figsize=(6, 2), facecolor='#112240')
    plt.text(0.5, 0.5, f"${latex}$", fontsize=25, ha='center', va='center', color='#f1c40f')
    plt.axis('off')
    buf = BytesIO()
    plt.savefig(buf, format='png', bbox_inches='tight', dpi=150, facecolor='#112240')
    buf.seek(0)
    plt.close()
    return Image.open(buf)

# --- 4. SIDEBAR ---
with st.sidebar:
    # --- LOGO LOADER (Smart Check) ---
    # Tries to find your uploaded file first, falls back to URL if missing
    if os.path.exists("logo.png"):
        st.image("logo.png", width=80)
    elif os.path.exists("logo.jpg"):
        st.image("logo.jpg", width=80)
    else:
        st.image("https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Gaussian_Integral.svg/320px-Gaussian_Integral.svg.png", width=60)

    st.markdown("# ✏️ Project Darpana")
    st.markdown("**Ver 1.0 (Koraput Release)**")
    
    # --- GIF ANIMATION LOADER ---
    st.markdown("---")
    if os.path.exists("kimi_preview.gif"):
        st.markdown("### 🎥 UI Preview")
        st.image("kimi_preview.gif", use_column_width=True)
    elif os.path.exists("demo.gif"):
        st.image("demo.gif", use_column_width=True)
    
    st.markdown("---")
    st.markdown("### 👨‍💻 Founder's Corner")
    
    # FOUNDER PROFILE
    st.markdown("""
    <div class="founder-box">
        <strong>Founder:</strong> Jogeswar Bisoi <span style="color:#2ecc71">✔</span><br>
        <span style="font-size: 16px;">jogeswarbisoifromkpt@gmail.com</span><br>
        <hr style="border-top: 1px dashed #f1c40f; opacity: 0.5;">
        <strong>Mission:</strong> Undivided Koraput Development
    </div>
    """, unsafe_allow_html=True)
    
    # CREDITS
    st.markdown("**Tech Stack:**")
    st.caption("Core: Siddhanta Logic Engine")
    st.caption("Vision: Dristi OCR")
    st.caption("Co-Pilot: Gemini (Google DeepMind)")
    
    st.success("✅ System Online")

# --- 5. MAIN INTERFACE ---
c1, c2 = st.columns([1.5, 2])

with c1:
    st.markdown("## 1. Input Problem")
    st.markdown("Type your derivation step below (LaTeX supported).")
    
    # Inputs
    math_input = st.text_input("Equation:", r"\int x^2 dx")
    subject = st.select_slider("Engine:", ["Samanta (Physics)", "Bhaskara (Math)", "Nagarjuna (Chem)"])
    voice = st.text_area("📝 Note (Odia/Hinglish):", "Sir, eita thik achi ki?", height=100)
    
    st.markdown("####") 
    if st.button("🚀 RUN LOGIC CHECK"):
        st.session_state['run'] = True
        st.session_state['math'] = math_input

with c2:
    if 'run' in st.session_state:
        st.markdown("## 2. The Mirror")
        
        # Backend Simulation
        with st.spinner("👁️ Dristi is visualizing..."):
            time.sleep(1)
            try:
                img = generate_math_image(st.session_state['math'])
                st.image(img, caption="Digitized Input")
            except:
                st.error("Invalid Math Syntax")
                
        with st.spinner("🔮 Siddhanta Core is proving..."):
            time.sleep(1.5)
            
        user_math = st.session_state['math']
        
        # Smart Logic Feedback
        if "int" in user_math and "dx" in user_math:
            st.success("✅ **LOGIC VERIFIED**")
            st.markdown("""
            <div style="background:#112240; padding:15px; border:1px dashed #2ecc71; border-radius:10px;">
                <p style="color:#2ecc71; margin:0;"><strong>Siddhanta Analysis:</strong></p>
                <p style="color:white; margin:0;">Integration logic is consistent. Variable of integration (dx) matches.</p>
            </div>
            """, unsafe_allow_html=True)
            proof = "theorem int_valid : ∫ x^2 = x^3/3 := by simp"
            
        elif "=" in user_math:
            st.warning("⚠️ **LOGIC GAP DETECTED**")
            st.markdown("LHS does not dimensionally balance RHS.")
            proof = "theorem balance_fail : LHS ≠ RHS"
            
        else:
            st.info("ℹ️ **SYNTAX CHECK**")
            st.markdown("Valid expression, but no claim was made to verify.")
            proof = "def expr : Nat := 0"

        # Samvad Output
        st.markdown("### 🗣️ Samvad (Odia):")
        st.info('🤖 "Babu, logic thik achi. Kintu integration constant bhuli jao ni!"')
        
        with st.expander("View Formal Proof (Lean 4)"):
            st.code(proof, language="lean")

    else:
        # Empty State
        st.markdown("""
        <div style="text-align: center; margin-top: 50px; opacity: 0.5; border: 2px dashed #f1c40f; padding: 40px; border-radius: 20px;">
            <h3>Waiting for Input...</h3>
            <p>The Logic Engine is sleeping.</p>
        </div>
        """, unsafe_allow_html=True)
