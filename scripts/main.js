
//Events.on(WorldLoadEvent, event => { 
    // Runs once when the Mindustry client finishes loading

//code for damaging tools
//but based on the nams, its lit not hard to guess
var woodPick = Vars.content.block("minecraftdustry-pick-wood");
var woodAxe = Vars.content.block("minecraftdustry-axe-wood");
var woodShovel = Vars.content.block("minecraftdustry-shovel-wood");
//HOW am i so DUMB
var stonePick = Vars.content.block("minecraftdustry-pick-stone");
var stoneAxe = Vars.content.block("minecraftdustry-axe-stone");
var stoneShovel = Vars.content.block("minecraftdustry-shovel-stone");

var ironPick = Vars.content.block("minecraftdustry-pick-iron");
var ironAxe = Vars.content.block("minecraftdustry-axe-iron");
var ironShovel = Vars.content.block("minecraftdustry-shovel-iron");

var diamondPick = Vars.content.block("minecraftdustry-pick-diamond");
var diamondAxe = Vars.content.block("minecraftdustry-axe-diamond");
var diamondShovel = Vars.content.block("minecraftdustry-shovel-diamond");
//YES, i am WELL AWARE this starts on the game load and does not ever stop.
    var task = Timer.schedule(() => {
    if(!Vars.state.isPaused()) {
    Vars.world.tiles.eachTile(t => { if((t.block() == woodAxe || t.block() == woodShovel || t.block() == woodPick) && t.isCenter()) damageTool(t.x,t.y, 2)});

    Vars.world.tiles.eachTile(t => { if((t.block() == stoneAxe || t.block() == stoneShovel || t.block() == stonePick) && t.isCenter()) damageTool(t.x,t.y, 1)});
    Vars.world.tiles.eachTile(t => { if((t.block() == ironAxe || t.block() == ironShovel || t.block() == ironPick) && t.isCenter()) damageTool(t.x,t.y, 0.5)});
    Vars.world.tiles.eachTile(t => { if((t.block() == diamondAxe || t.block() == diamondShovel || t.block() == diamondPick) && t.isCenter()) damageTool(t.x,t.y, 0.15)});
}
}, 0, 1);

function damageTool(x,y, dmg) {
Vars.world.build(x,y).damage(dmg)
}
//code for mining blocks.
//again, not hard to figure out

let deepslateWall = Vars.content.block("minecraftdustry-wall-env-deepslate");
let stoneWall = Vars.content.block("minecraftdustry-wall-env-stone");
let netherrackWall = Vars.content.block("minecraftdustry-wall-env-netherrack");
let grassWall = Vars.content.block("minecraftdustry-wall-env-grass");
let bedrockWall = Vars.content.block("minecraftdustry-wall-env-bedrock");
let blackstoneWall = Vars.content.block("minecraftdustry-wall-env-blackstone");
let endstoneWall = Vars.content.block("minecraftdustry-wall-env-endstone");
let basaltWall = Vars.content.block("minecraftdustry-wall-env-basalt");


var mSmallX = Vars.content.block("minecraftdustry-build-mine-block-wood");
var mSmall = Vars.content.block("minecraftdustry-build-mine-block");
var mMedium = Vars.content.block("minecraftdustry-build-mine-block2");
var mLarge = Vars.content.block("minecraftdustry-build-mine-block3");

Events.on(EventType.BlockBuildEndEvent, event => {
Vars.world.tiles.eachTile(t => { if(t.block() == mSmallX) mineSmall(t.x,t.y)});
Vars.world.tiles.eachTile(t => { if(t.block() == mSmall) mineSmall(t.x,t.y)});
Vars.world.tiles.eachTile(t => { if(t.block() == mMedium) mineMedium(t.x,t.y)});Vars.world.tiles.eachTile(t => { if(t.block() == mLarge) mineLarge(t.x,t.y)});
});


function mineSmall(x,y) {
removeBlock(x+1,y);
removeBlock(x-1,y);
removeBlock(x,y+1);
removeBlock(x,y-1);
Vars.world.tile(x,y).setBlock(Blocks.air);
}
function mineMedium(x,y) {
removeBlock(x+1,y);
removeBlock(x-1,y);
removeBlock(x,y+1);
removeBlock(x,y-1);
removeBlock(x+1,y+1);
removeBlock(x+1,y-1);
removeBlock(x-1,y+1);
removeBlock(x-1,y-1);
Vars.world.tile(x,y).setBlock(Blocks.air);
}

function mineLarge(x,y) {
removeBlock(x+1,y);
removeBlock(x-1,y);
removeBlock(x,y+1);
removeBlock(x,y-1);
removeBlock(x+1,y+1);
removeBlock(x+1,y-1);
removeBlock(x-1,y+1);
removeBlock(x-1,y-1);
removeBlock(x+2,y);
removeBlock(x-2,y);
removeBlock(x,y+2);
removeBlock(x,y-2);
Vars.world.tile(x,y).setBlock(Blocks.air);
}
function removeBlock(x,y) {
t = Vars.world.tile(x,y);
 if(t.block() == deepslateWall || t.block() == basaltWall || t.block() == stoneWall || t.block() == netherrackWall || t.block() == grassWall || t.block() == blackstoneWall || t.block() == endstoneWall) {
    t.setBlock(Blocks.air);
}
}
//});