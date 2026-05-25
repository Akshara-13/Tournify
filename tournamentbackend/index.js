const express = require('express')
const {open} = require('sqlite')
const cors=require('cors')
const sqlite3 = require('sqlite3')
const path = require('path')
const dbPath = path.join(__dirname, 'tournament.db')
const app = express()
let db = null
app.use(cors())
app.use(express.json())
const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    app.listen(3001, () => {
      console.log("Server Running at http://localhost:3001/");
    });
  } catch (e) {
    console.log(`DB Error: ${e.message}`);
    process.exit(1);
  }
};

initializeDBAndServer();
//API 1
app.post('/users', async (request, response) => {
  try {
    const {user_name, password, role } = request.body;
    const addTournamentQuery = `
      INSERT INTO users (user_name, password, role) 
      VALUES ('${user_name}', '${password}', '${role}');
    `;
    await db.run(addTournamentQuery);
    response.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error.message);
    response.status(500).json({ error: error.message }); // Keeps the response as JSON
  }
});
//API 2
app.get("/dashboard/tournaments", async (request, response) => {
  const gettournamentQuery = `
    SELECT
      *
    FROM
     tournaments`;
  const tournamentArray = await db.all(gettournamentQuery);
  response.send(tournamentArray);
});
//API 3
app.get("/matches", async (request, response) => {
  const getmatchesQuery = `
    SELECT
      *
    FROM
     matches`;
  const matchesArray = await db.all(getmatchesQuery);
  response.send(matchesArray);
});
//API 4
app.get("/teams", async (request, response) => {
  const getteamsQuery = `
    SELECT
      *
    FROM
     teams`;
  const teamsArray = await db.all(getteamsQuery);
  response.send(teamsArray);
});
//API 5
app.get("/players", async (request, response) => {
  const getplayersQuery = `
    SELECT
      *
    FROM
     players`;
  const playersArray = await db.all(getplayersQuery);
  response.send(playersArray);
});
//API 6
app.get("/notifications", async (request, response) => {
  const getnotificationQuery = `
    SELECT
      *
    FROM
     notifications`;
  const notificationsArray = await db.all(getnotificationQuery);
  response.send(notificationsArray);
});
//API 7
app.get("/standings", async (request, response) => {
  const getstandingsQuery = `
    SELECT
      *
    FROM
     standings`;
  const standingsArray = await db.all(getstandingsQuery);
  response.send(standingsArray);
});
//API 8
app.post("/tournaments", async (request, response) => {
  const {
    tournament_name,
    game_type,
    start_date,
    end_date,
    status
  } =request.body;
  const addTournamentQuery= `
    INSERT INTO tournaments(
    tournament_name,
    game_type,
    start_date,
    end_date,
    status)
    VALUES
      (
        "${tournament_name}",
         "${game_type}",
         "${start_date}",
         "${end_date}",
         "${status}");
`;

  const dbResponse = await db.run(addTournamentQuery);
  const tournament_id = dbResponse.last_id;
  response.send({ tournament_id:tournament_id});
});
//API 9
app.post("/matches", async (request, response) => {
  const {
    tournament_id,
    match_date,
    match_status,
    winner_team_id,
    score_summary,
    team1_id,
    team2_id
  } =request.body;
  const addmatchQuery= `
    INSERT INTO
    matches(
    tournament_id,
    match_date,
    match_status,
    winner_team_id,
    score_summary,
    team1_id,
    team2_id
    )
    VALUES
      (
         ${tournament_id},
         "${match_date}",
         "${match_status}",
         "${winner_team_id}",
         "${score_summary}",
         ${team1_id},
         ${team2_id});
`;

  const dbResponse = await db.run(addmatchQuery);
  const match_id = dbResponse.last_id;
  response.send({ match_id:match_id});
});
//API 10
app.post("/players", async (request, response) => {
  const {
    player_name,
    team_id,
    position_role
  } =request.body;
  const addplayerQuery= `
    INSERT INTO
    players(
    player_name,
    team_id,
    position_role
    )
    VALUES
      (
         "${player_name}",
         ${team_id},
         "${position_role}");
`;

  const dbResponse = await db.run(addplayerQuery);
  const player_id = dbResponse.last_id;
  response.send({ player_id:player_id});
});
//API 11
app.post("/teams", async (request, response) => {
  const {
    team_name,
    created_at,
    tournament_id,
  } =request.body;
  const addteamQuery= `
    INSERT INTO
    teams(
    team_name,
    created_at,
    tournament_id
    )
    VALUES
      (
         "${team_name}",
         "${created_at}",
         ${tournament_id}
      );
`;

  const dbResponse = await db.run(addteamQuery);
  const team_id = dbResponse.last_id;
  response.send({ team_id:team_id});
});
//API 12
app.put("/match/:matchId/result", async (request, response) => {
  const {matchId } = request.params;
  const matchDetails = request.body;
  const {
    match_id,
    tournament_id,
    match_date,
    match_status,
    winner_team_id,
    score_summary,
    team1_id,
    team2_id
    
  } = matchDetails;
  const updatematchQuery = `
    UPDATE
      matches
    SET
         match_id=${match_id},
         tournament_id=${tournament_id},
         match_date="${match_date}",
         match_status="${match_status}",
         winner_team_id="${winner_team_id}",
         score_summary="${score_summary}",
         team1_id=${team1_id},
         team2_id=${team2_id}
    WHERE
      match_id = ${matchId};`;
  await db.run(updatematchQuery);
  response.send("match Updated Successfully");
});
//API1 3
app.get("/tournaments/:id/standings", async (request, response) => {
  const {id} = request.params;
  const gettournamentQuery = `
    SELECT
      *
    FROM
      tournaments
    WHERE
      tournament_id = ${id};`;
  const tournament = await db.get(gettournamentQuery);
  response.send(tournament);
});
