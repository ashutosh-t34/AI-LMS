from fastapi import FastAPI


app = FastAPI()



@app.get("/")

def home():

    return {

        "message":"AI Engine Running Successfully 🤖"

    }



@app.post("/recommend")

def recommend_course(data:dict):


    skills = data["skills"]

    goal = data["goal"]


    return {

        "message":"AI Recommendation Generated",

        "your_skills":skills,

        "goal":goal,

        "recommendation":[

            "JavaScript Advanced",

            "React.js",

            "Node.js",

            "PostgreSQL",

            "AI Integration"

        ]

    }