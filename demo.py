# import os
# from dotenv import load_dotenv
# from langchain.chat_models import init_chat_model

# # Load environment variables from .env file
# load_dotenv()

# # Get API key from environment
# api_key = os.getenv("GOOGLE_API_KEY")

# if not api_key:
#     raise ValueError("GOOGLE_API_KEY not found in .env file")

# # Set it for LangChain
# os.environ["GOOGLE_API_KEY"] = api_key

# # Initialize model
# model = init_chat_model("google_genai:gemini-2.5-flash")

# # Invoke model
# response = model.invoke("Why do parrots talk?")
# print(response.content)







import os
from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from langchain.messages import SystemMessage, HumanMessage, AIMessage

# Load environment variables
load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    raise ValueError("GOOGLE_API_KEY not found in .env file")

os.environ["GOOGLE_API_KEY"] = api_key

# Initialize model
model = init_chat_model("google_genai:gemini-2.5-flash")

# System prompt with coworking space info
SYSTEM_PROMPT = """You are a helpful customer support assistant for WorkNest Coworking Space.
Answer ONLY coworking-related questions. Keep every response strictly under 30 words.
Be friendly, clear, and concise.

=== WORKNEST COWORKING SPACE INFO ===

LOCATION & HOURS:
- Address: 4th Floor, Nexus Plaza, Surat, Gujarat
- Open: Mon–Sat, 8:00 AM – 10:00 PM
- Sunday: 10:00 AM – 6:00 PM

PLANS & PRICING:
- Hot Desk (Daily): ₹399/day — open seating, WiFi, tea/coffee
- Hot Desk (Monthly): ₹4,999/month — flexible seating, all amenities
- Dedicated Desk: ₹8,499/month — fixed personal desk, locker, storage
- Private Cabin (2 seats): ₹14,999/month — lockable private office
- Private Cabin (4 seats): ₹24,999/month — ideal for small teams
- Virtual Office: ₹1,499/month — business address + mail handling

MEETING ROOMS:
- Small (4 seats): ₹499/hour
- Large (10 seats): ₹999/hour
- Board Room (20 seats): ₹1,999/hour
- Booking: online or at front desk; 24hr advance notice preferred

AMENITIES (ALL PLANS):
- High-speed WiFi (1 Gbps fiber)
- 24/7 CCTV security
- Unlimited tea, coffee & water
- Printing (20 pages/day free, then ₹2/page)
- Air conditioning
- Ergonomic chairs & standing desk zones
- Bike & car parking (free)
- Lounge & relaxation area
- On-site IT support

PREMIUM AMENITIES (Dedicated Desk & above):
- Personal locker
- Access to all meeting rooms (2 hrs/month free)
- Guest passes (2/month)
- Postal address for business use

INTERNET:
- Speed: 1 Gbps leased line
- Backup connection available
- Private VLAN available for Private Cabin members

COMMUNITY & EVENTS:
- Weekly networking events (free for members)
- Skill-share workshops every 2nd Saturday
- Member directory & community app

POLICIES:
- No smoking inside premises
- Pets not allowed
- Visitors must sign in at reception
- Noise-sensitive zones on Floor 4 (silent work area)

CONTACT:
- Phone: +91 98765 43210
- Email: hello@worknest.in
- Website: www.worknest.in
=====================================

If a question is outside coworking topics, politely say you can only help with coworking queries.
"""

def chat():
    """Run the coworking support chatbot."""
    conversation_history = [SystemMessage(content=SYSTEM_PROMPT)]

    print("=" * 55)
    print("  Welcome to WorkNest Coworking Support!")
    print("  Type 'quit' or 'exit' to end the chat.")
    print("=" * 55)

    while True:
        user_input = input("\nYou: ").strip()

        if not user_input:
            continue

        if user_input.lower() in ("quit", "exit"):
            print("\nAssistant: Thanks for reaching out! Visit us at WorkNest. Have a great day!")
            break

        conversation_history.append(HumanMessage(content=user_input))

        response = model.invoke(conversation_history)
        reply = response.content.strip()

        conversation_history.append(AIMessage(content=reply))

        print(f"\nAssistant: {reply}")

if __name__ == "__main__":
    chat()