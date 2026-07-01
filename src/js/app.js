import GameSavingLoader from '../js/GameSavingLoader'

(async () => {
  try {
    const playerSavingGame = await GameSavingLoader.load();
    console.log(playerSavingGame);
  } catch (error) {
    console.log(error);
  }
})();