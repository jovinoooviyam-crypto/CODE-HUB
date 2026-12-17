
/*
=================================================
 TEAM UNITY - ARTIST DATABASE
=================================================

Skill levels:

beginner      = Gray
intermediate  = Green
between-level = Blue
advanced      = Red
master        = Gold

=================================================
*/

const beginner = le1;
const intermediate = le2;
const advanced = le3;
const between = le4;
const master = le5 

window.ARTISTS = [

  {
    id: 1,

    name: "Arun Kumar",
    image: "",
    artForm: "Parai",
    location: "Chennai",
    skills: [
      {name: "Parai Performance", level: le5},
      {name: "Traditional Beats", level: le3},
      {name: "Stage Performance", level: le1},
      {name: "Team Coordination", level: le4},
      {name: "Folk Music", level: le2},
      {name: "Teaching", level: le5}
    ]
  },

  {
    id: 1,

    name: "Krishna",
    image: "",
    artForm: "Parai",
    location: "Chennai",
    skills: [
      {name: "parai", level: ""},
      {name: "Traditional Beats", level: "advanced"},
      {name: "Stage Performance", level: "intermediate"},
      {name: "Team Coordination", level: "between-level"},
      {name: "Folk Music", level: "advanced"},
      {name: "Teaching", level: "master"}
    ]
  },

];
