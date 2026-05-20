/**
 * StatsTracker — Tracking de estadísticas del live en tiempo real
 * Top Gifters, Top Likes, Wins, Viewers, etc.
 */
class StatsTracker {
  constructor(store) {
    this.store = store;
    this.reset();
    this.winGoal = store.get('winGoal', 5);
  }

  reset() {
    this.gifters = new Map();   // username → { nickname, profilePic, coins, amount }
    this.likers = new Map();    // username → { nickname, profilePic, likes }
    this.viewers = 0;
    this.totalLikes = 0;
    this.totalGifts = 0;
    this.totalCoins = 0;
    this.totalFollowers = 0;
    this.totalSubs = 0;
    this.wins = 0;
    this.kills = 0;
    this.deaths = 0;
    this.timer = null;
    this.comments = [];
    this.sessionStart = Date.now();
  }

  update(event) {
    switch (event.type) {
      case 'gift':
        this._updateGifter(event);
        this.totalGifts += event.amount || 1;
        this.totalCoins += (event.coins || 0) * (event.amount || 1);
        break;

      case 'like':
        this._updateLiker(event);
        this.totalLikes = event.totalLikeCount || (this.totalLikes + (event.likeCount || 1));
        break;

      case 'follow':
        this.totalFollowers++;
        break;

      case 'subscribe':
        this.totalSubs++;
        break;

      case 'viewers':
        this.viewers = event.count;
        break;

      case 'comment':
        this.comments.unshift({
          username: event.username,
          nickname: event.nickname,
          profilePicture: event.profilePicture,
          text: event.comment,
          timestamp: event.timestamp,
        });
        if (this.comments.length > 50) this.comments.pop();
        break;
    }
  }

  _updateGifter(event) {
    const existing = this.gifters.get(event.username) || {
      username: event.username,
      nickname: event.nickname,
      profilePicture: event.profilePicture,
      coins: 0,
      amount: 0,
    };
    existing.coins += (event.coins || 0) * (event.amount || 1);
    existing.amount += event.amount || 1;
    existing.nickname = event.nickname;
    existing.profilePicture = event.profilePicture;
    this.gifters.set(event.username, existing);
  }

  _updateLiker(event) {
    const existing = this.likers.get(event.username) || {
      username: event.username,
      nickname: event.nickname,
      profilePicture: event.profilePicture,
      likes: 0,
    };
    existing.likes += event.likeCount || 1;
    existing.nickname = event.nickname;
    existing.profilePicture = event.profilePicture;
    this.likers.set(event.username, existing);
  }

  // ─── Top Lists ───────────────────────────────────────────────────────

  getTopGifters(limit = 10) {
    return Array.from(this.gifters.values())
      .sort((a, b) => b.coins - a.coins)
      .slice(0, limit);
  }

  getTopLikers(limit = 10) {
    return Array.from(this.likers.values())
      .sort((a, b) => b.likes - a.likes)
      .slice(0, limit);
  }

  // ─── Wins ────────────────────────────────────────────────────────────

  addWin() {
    this.wins++;
    this.store.set('wins', this.wins);
  }

  setWins(wins) {
    this.wins = wins;
    this.store.set('wins', this.wins);
  }

  modifyWins(delta) {
    this.wins = this.wins + delta;
    this.store.set('wins', this.wins);
  }

  setWinGoal(goal) {
    this.winGoal = goal;
    this.store.set('winGoal', goal);
  }

  // ─── Survival Stats ──────────────────────────────────────────────────

  addKill() { this.kills++; }
  addDeath() { this.deaths++; }
  setTimer(seconds) { this.timer = seconds; }

  // ─── All Stats ───────────────────────────────────────────────────────

  getAll() {
    return {
      topGifters: this.getTopGifters(12),
      topLikers: this.getTopLikers(10),
      viewers: this.viewers,
      totalLikes: this.totalLikes,
      totalGifts: this.totalGifts,
      totalCoins: this.totalCoins,
      totalFollowers: this.totalFollowers,
      totalSubs: this.totalSubs,
      wins: this.wins,
      winGoal: this.winGoal,
      kills: this.kills,
      deaths: this.deaths,
      timer: this.timer,
      comments: this.comments.slice(0, 20),
      sessionDuration: Math.floor((Date.now() - this.sessionStart) / 1000),
    };
  }
}

module.exports = StatsTracker;
