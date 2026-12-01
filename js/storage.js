let STORAGE_KEYS = {
    accountsCount: "learnflow_accounts_count",
    accountPrefix: "learnflow_account_",
    session: "learnflow_session",
    attemptsPrefix: "learnflow_attempts_",
    scoresPrefix: "learnflow_scores_"
};
let topicIds = ["variables", "dom", "arrays", "storage"];

function getAccounts() {
    let accounts = [];
    let count = parseInt(localStorage.getItem(STORAGE_KEYS.accountsCount), 10);
    if (isNaN(count) || count < 0) return accounts;

    for (let index = 0; index < count; index++) {
        let prefix = STORAGE_KEYS.accountPrefix + index + "_";
        let fullname = localStorage.getItem(prefix + "fullname");
        let username = localStorage.getItem(prefix + "username");
        let password = localStorage.getItem(prefix + "password");
        if (fullname == null || username == null || password == null) continue;
        accounts.push({ fullname: fullname, username: username, password: password });
    }
    return accounts;
}

function saveAccounts(accounts) {
    for (let index = 0; index < accounts.length; index++) {
        let prefix = STORAGE_KEYS.accountPrefix + index + "_";
        localStorage.setItem(prefix + "fullname", accounts[index].fullname);
        localStorage.setItem(prefix + "username", accounts[index].username);
        localStorage.setItem(prefix + "password", accounts[index].password);
    }
    localStorage.setItem(STORAGE_KEYS.accountsCount, accounts.length);
}

function getSessionUsername() {
    return localStorage.getItem(STORAGE_KEYS.session) || "";
}

function setSessionUsername(username) {
    localStorage.setItem(STORAGE_KEYS.session, username);
}

function clearSession() {
    localStorage.removeItem(STORAGE_KEYS.session);
}

function requireSession() {
    if (getSessionUsername() == "") {
        window.location.href = "index.html";
        return false;
    }
    return true;
}

function getUserKeyPrefix(prefix, username) {
    return prefix + encodeURIComponent(username) + "_";
}

function getAttempts(username) {
    let attempts = [];
    let prefix = getUserKeyPrefix(STORAGE_KEYS.attemptsPrefix, username);
    let count = parseInt(localStorage.getItem(prefix + "count"), 10);
    if (isNaN(count) || count < 0) return attempts;

    for (let index = 0; index < count; index++) {
        let attemptPrefix = prefix + index + "_";
        let topicScores = {};
        topicIds.forEach(function (topicId) {
            topicScores[topicId] = parseInt(localStorage.getItem(attemptPrefix + topicId), 10) || 0;
        });
        attempts.push({
            id: parseInt(localStorage.getItem(attemptPrefix + "id"), 10),
            topicId: localStorage.getItem(attemptPrefix + "topicId") || "all",
            title: localStorage.getItem(attemptPrefix + "title") || "Quiz",
            correct: parseInt(localStorage.getItem(attemptPrefix + "correct"), 10) || 0,
            total: parseInt(localStorage.getItem(attemptPrefix + "total"), 10) || 0,
            score: parseInt(localStorage.getItem(attemptPrefix + "score"), 10) || 0,
            topicScores: topicScores,
            date: localStorage.getItem(attemptPrefix + "date") || ""
        });
    }
    return attempts;
}

function saveAttempt(attempt) {
    let username = getSessionUsername();
    let prefix = getUserKeyPrefix(STORAGE_KEYS.attemptsPrefix, username);
    let attempts = getAttempts(username);
    let attemptIndex = attempts.length;
    let attemptPrefix = prefix + attemptIndex + "_";

    localStorage.setItem(attemptPrefix + "id", attempt.id);
    localStorage.setItem(attemptPrefix + "topicId", attempt.topicId);
    localStorage.setItem(attemptPrefix + "title", attempt.title);
    localStorage.setItem(attemptPrefix + "correct", attempt.correct);
    localStorage.setItem(attemptPrefix + "total", attempt.total);
    localStorage.setItem(attemptPrefix + "score", attempt.score);
    localStorage.setItem(attemptPrefix + "date", attempt.date);
    localStorage.setItem(prefix + "count", attemptIndex + 1);

    let bestPrefix = getUserKeyPrefix(STORAGE_KEYS.scoresPrefix, username);
    topicIds.forEach(function (topicId) {
        let score = attempt.topicScores[topicId] || 0;
        let savedScore = parseInt(localStorage.getItem(bestPrefix + topicId), 10);
        if (isNaN(savedScore) || score > savedScore) {
            localStorage.setItem(bestPrefix + topicId, score);
        }
        localStorage.setItem(attemptPrefix + topicId, score);
    });
}

function getBestScores(username) {
    let scores = {};
    let prefix = getUserKeyPrefix(STORAGE_KEYS.scoresPrefix, username);
    topicIds.forEach(function (topicId) {
        let score = localStorage.getItem(prefix + topicId);
        if (score == null) return;
        scores[topicId] = parseInt(score, 10);
    });
    return scores;
}

function clearUserProgress(username) {
    let attemptsPrefix = getUserKeyPrefix(STORAGE_KEYS.attemptsPrefix, username);
    let attemptCount = parseInt(localStorage.getItem(attemptsPrefix + "count"), 10) || 0;
    for (let index = 0; index < attemptCount; index++) {
        let attemptPrefix = attemptsPrefix + index + "_";
        ["id", "topicId", "title", "correct", "total", "score", "date"].forEach(function (field) {
            localStorage.removeItem(attemptPrefix + field);
        });
        topicIds.forEach(function (topicId) {
            localStorage.removeItem(attemptPrefix + topicId);
        });
    }
    localStorage.removeItem(attemptsPrefix + "count");

    let scoresPrefix = getUserKeyPrefix(STORAGE_KEYS.scoresPrefix, username);
    topicIds.forEach(function (topicId) {
        localStorage.removeItem(scoresPrefix + topicId);
    });
}
