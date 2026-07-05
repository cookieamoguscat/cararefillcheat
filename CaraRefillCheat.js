Game.Win('Cheated cookies taste awful');
Game.Win('Third-party');
if(CaraRefillCheat === undefined) var CaraRefillCheat = {};
if(typeof CCSE == 'undefined') Game.LoadMod('https://klattmose.github.io/CookieClicker/' + (0 ? 'Beta/' : '') + 'CCSE.js');
CaraRefillCheat.name = 'CaraRefillCheat';

CaraRefillCheat.begin = () => {
    
Game.refillLumpTimer = () => {
    Game.lumpRefill = 0;

}
    CaraRefillCheat.update = () => {Game.refillLumpTimer()}
		Game.customDrawSpecial.push(CaraRefillCheat.update);

    
}

if(!CaraRefillCheat.isLoaded){
	if(CCSE && CCSE.isLoaded){
		CaraRefillCheat.begin();
	}
	else{
		if(!CCSE) var CCSE = {};
		if(!CCSE.postLoadHooks) CCSE.postLoadHooks = [];
		CCSE.postLoadHooks.push(CaraRefillCheat.begin);
	}
}