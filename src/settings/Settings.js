/**
 * Settings manager: simple localStorage persistence for settings and high score
 */
const KEY = 'karate-school-settings-v1';

const defaults = {
  sound: true,
  debug: false,
  highScore: 0
};

export default class Settings {
  static load(){
    try{
      const raw = localStorage.getItem(KEY);
      if (!raw) return Object.assign({}, defaults);
      const parsed = JSON.parse(raw);
      return Object.assign({}, defaults, parsed);
    }catch(e){
      return Object.assign({}, defaults);
    }
  }

  static save(obj){
    const copy = Object.assign({}, defaults, obj);
    localStorage.setItem(KEY, JSON.stringify(copy));
  }
}
