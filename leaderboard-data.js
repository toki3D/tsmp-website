// Real leaderboard stats from the Tokyo Core SMP server, matching the in-game /leaderboards (TokioLeaderboards).
// Sources (read-only copies): player stat files, TokioVote votes.db, WeeklyQuests players.db, AxKoth data.mv.db, ajLeaderboards cache, Boss Slayer from the console command /boss top kills (this season).
// Each row: [player name, stat 1, stat 2, ...]
// overall: [name, points, boards placed on, position]  points = 10 for #1 ... 1 for #10 on each board
window.TSMP_LB = {
  updated: "2026-12-19",
  votes: [["_ISDA",240,127,36],["Sykee3",212,116,34],["Franxsy",198,112,33],["1mcnil",180,94,23],["da1nonly_bel",176,64,28],["ItsXan_",169,87,17],["ravixoxo",167,90,18],["woonugh",164,81,10],[".masterMPE1793",163,85,19],["MONSTERMIND4",152,71,11]],
  koth: [["bmoclient",43],["Lebby_67",32],["cleff",29],["_ISDA",21],["Levius",17],["Yel_",15],["MONSTERMIND4",11],["_Ulquiorra_",9],["EightyPour",9],["Ax3mania",8]],
  quests: [["_ISDA",674510,133],["da1nonly_bel",672910,132],["Jiswa",213460,78],["EggStream",184040,73],["PATHETIQUES",132300,62],["Sev_",111850,58],["MONSTERMIND4",82860,50],["Fl_m",77670,49],["FarmerPriest",32800,33],["cleff",29680,31]],
  wealth: [["Lebby_67",11162917.65],["Sykee3",8772381.54],["Art_Hour",8064672.68],["Paynee",7847429.86],["Smike03",6107282.83],["MONSTERMIND4",5148603.28],["Canona",5119921.6],["Shaunncy",4934372.88],["Sev_",4482633.72],["Ittomi",3621162.87]],
  blocks: [["_ISDA",758308,1519,389],["siyen",454022,586,214],["Lebby_67",357111,246,82],["_Azel27",350603,95,60],["bmoclient",342881,188,68],["Jekssih",333679,94,0],["luriels",302018,460,9],["1mcnil",299125,1079,140],["mcfluryyyyyy",284939,276,142],["xukasa_",274849,450,98]],
  playtime: [["Chiseiii",790.9,131,362.2],["Lebby_67",788.4,88,537.5],["Franxsy",776.7,127,367],["_ISDA",750.9,124,363.3],["Khianz",719.6,119,362.8],["Makaizu",608.3,81,450.6],["MelodyEN",597.1,82,436.9],["Ittomi",555.8,49,680.6],["Yel_",549.7,113,291.9],["TIGERNGANI",528.5,249,127.3]],
  fishing: [["Lebby_67",91909],["Canona",54903],["_ISDA",33878],["Orion3404",25366],["bmoclient",16279],["Tokiii1",14318],["cleff",11903],["MONSTERMIND4",11670],["AxieKothh",11408],["Teously",11195]],
  harvest: [["_ISDA",2139],["Lebby_67",638],["Levius",420],["xDelta",334],["MrGh0st1y",244],["Makaizu",217],["michael",175],["Smike03",161],["VryyVenn",156],["TMineDA",140]],
  bosses: [["Lebby_67",52],["Khianz",47],["_ISDA",45],["Chiseiii",40],["YukiKaide",29],["MashedPotato0",27],["bmoclient",20],["Fl_m",16],["Sykee3",14],["JoshuaDisgrasya",12]],
  overall: [["_ISDA",70,8,0],["Lebby_67",65,7,1],["bmoclient",26,4,2],["Sykee3",20,3,3],["MONSTERMIND4",17,5,4],["Chiseiii",17,2,5],["Franxsy",16,2,6],["da1nonly_bel",15,2,7],["Khianz",15,2,8],["Levius",14,2,9]],
};
