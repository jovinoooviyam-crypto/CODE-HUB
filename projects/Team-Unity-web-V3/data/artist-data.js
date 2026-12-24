
/*
==================================================
 TEAM UNITY - ARTIST DATABASE
==================================================

 EXPERIENCE COLOUR SYSTEM

 beginner              = Gray
 intermediate          = Green
 intermediate-advanced = Blue
 advanced              = Red
 master                = Gold

==================================================
*/

window.EXPERIENCE_LEVELS = {

  beginner: {
    label: "Beginner",
    color: "#bdbdbd"
  },

  intermediate: {
    label: "Intermediate",
    color: "#43a047"
  },

  "intermediate-advanced": {
    label: "Intermediate - Advanced",
    color: "#2874e8"
  },

  advanced: {
    label: "Advanced",
    color: "#e53935"
  },

  master: {
    label: "Master",
    color: "#e8c35f"
  }

};


/*
==================================================
 ARTIST INFORMATION

 Add your artists below.

 name  = Artist name
 role  = Artform
 photo = Image URL (leave empty if unavailable)

 skills:
 name  = Skill name
 level = Experience level

==================================================
*/

window.TEAM_DATA = [

  {
    name: "Arjun Raj",
    role: "parai",
    photo: "",

    skills: [

      { name: "Drums", level: "master" },
      { name: "Rhythm", level: "advanced" },
      { name: "Stage", level: "intermediate-advanced" },
      { name: "Tuning", level: "intermediate" },
      { name: "Lead", level: "beginner" }

    ]
  },


  {
    name: "Karthik Selvan",
    role: "parai",
    photo: "",

    skills: [

      { name: "Drums", level: "advanced" },
      { name: "Lead", level: "intermediate-advanced" },
      { name: "Vocals", level: "beginner" }

    ]
  },


  {
    name: "Muthu Velan",
    role: "nadaswaram",
    photo: "",

    skills: [

      { name: "Reed", level: "beginner" },
      { name: "Tuning", level: "intermediate" }

    ]
  },


  {
    name: "Selvi Ananth",
    role: "nadaswaram",
    photo: "",

    skills: [

      { name: "Melody", level: "master" },
      { name: "Stage", level: "advanced" },
      { name: "Lead", level: "intermediate" }

    ]
  },


  {
    name: "Ravi Kumar",
    role: "thavil",
    photo: "",

    skills: [

      { name: "Rhythm", level: "advanced" },
      { name: "Drums", level: "master" },
      { name: "Stage", level: "intermediate" },
      { name: "Tuning", level: "intermediate-advanced" },
      { name: "Lead", level: "beginner" }

    ]
  }

];
