
/*
==================================================
 TEAM UNITY - ARTIST DATABASE
==================================================
 EXPERIENCE LEVELS

 LV1 = Beginner      - Gray
 LV2 = Intermediate  - Green
 LV3 = Advanced      - Blue
 LV4 = Expert        - Red
 LV5 = Master        - Gold
==================================================
*/

window.EXPERIENCE_LEVELS = {

  lv1: {
    label: "LV1 - Beginner",
    color: "#9e9e9e"
  },

  lv2: {
    label: "LV2 - Intermediate",
    color: "#43a047"
  },

  lv3: {
    label: "LV3 - Advanced",
    color: "#2874e8"
  },

  lv4: {
    label: "LV4 - Expert",
    color: "#e53935"
  },

  lv5: {
    label: "LV5 - Master",
    color: "#e8c35f"
  }

};


/*
==================================================
 ARTIST DATA

 name  = Artist name
 role  = Artform
 photo = Image URL

 skills:
 name  = Skill name
 level = lv1 / lv2 / lv3 / lv4 / lv5
==================================================
*/

window.TEAM_DATA = [

  {
    name: "Arjun Raj",
    role: "parai",
    photo: "src/MP-anna.jpg",

    skills: [
      { name: "Drums", level: "lv5" },
      { name: "Rhythm", level: "lv4" },
      { name: "Stage", level: "lv3" },
      { name: "Tuning", level: "lv2" },
      { name: "Lead", level: "lv1" }
    ]
  },

  {
    name: "Karthik Selvan",
    role: "parai",
    photo: "",

    skills: [
      { name: "Drums", level: "lv4" },
      { name: "Lead", level: "lv3" },
      { name: "Vocals", level: "lv1" }
    ]
  },

  {
    name: "Muthu Velan",
    role: "nadaswaram",
    photo: "",

    skills: [
      { name: "Reed", level: "lv1" },
      { name: "Tuning", level: "lv2" }
    ]
  },

  {
    name: "Selvi Ananth",
    role: "nadaswaram",
    photo: "",

    skills: [
      { name: "Melody", level: "lv5" },
      { name: "Stage", level: "lv4" },
      { name: "Lead", level: "lv2" }
    ]
  },

  {
    name: "Ravi Kumar",
    role: "thavil",
    photo: "",

    skills: [
      { name: "Rhythm", level: "lv4" },
      { name: "Drums", level: "lv5" },
      { name: "Stage", level: "lv2" },
      { name: "Tuning", level: "lv3" },
      { name: "Lead", level: "lv1" }
    ]
  }

];
