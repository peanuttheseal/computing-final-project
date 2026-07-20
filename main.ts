/** This variable here is the one for the uh uh uhhhh OH YEAH the player sprite */
function introScene() {
    
    scene.setBackgroundColor(2)
    //  Placeholder background above, to replace with Joanna's background image later)
    game.setDialogTextColor(8)
    //  This is dialog colour for the owner, remember to make the other ghosts' colour 9 as a hint
    story.printCharacterText("Well, well! Thank you for coming, uh...")
    player_name2 = game.askForString("[It seems your client has forgotten your name.]")
    story.printCharacterText("Right, thank you, " + player_name2 + " for coming!")
    story.printCharacterText("I'll just go over what you gotta do today.")
    story.printCharacterText("You should have your tools with you, right? Just slash at the ghosts when you see 'em.")
    story.printCharacterText("Should be able ta' get your tools by hitting B.")
    story.printCharacterText("They're pretty toxic, though. Run through them and I'm afraid you'll lose your soul.")
    story.printCharacterText("That should be it, yeah? Questions?")
    story.showPlayerChoices("How do you know they're toxic?", "Nah, I got this.")
    choice = story.getLastAnswer()
    if (choice == "How do you know they're toxic?") {
        game.setDialogTextColor(8)
        story.printCharacterText("Oh!")
        story.printCharacterText("Um.")
        story.printCharacterText("We'll just say I have a lot of experience.")
        story.printCharacterText("*clears throat* Now, you've gotten the task proper, yeah?")
        story.printCharacterText("Just clear out the ghosts in the living room first. They're nasty.")
        startGameplay()
    } else if (choice == "Nah, I got this.") {
        game.setDialogTextColor(8)
        story.printCharacterText("Marvellous! You're quite the fast learner, " + player_name2)
        story.printCharacterText("Now, you've gotten the task proper, yeah?")
        story.printCharacterText("Just clear out the ghosts in the living room first. They're nasty.")
        startGameplay()
    }
    
}

//  Okay this next part is the actual story bit
function introduction() {
    game.setDialogTextColor(0)
    story.printCharacterText("You're not sure how you ended up here.")
    story.printCharacterText("Oh, right. Your overdue rent.")
    story.printCharacterText("Unemployment and, well, brokeness has brought you to new lows.")
    story.printCharacterText("Which is how you ended up here.")
    introScene()
}

//  For the title screen
function titleScreen() {
    //  1. Set your custom background image asset
    //  (Replace 'title_art' with the actual name of your image asset from the editor)
    scene.setBackgroundImage(assets.image`
        placeholder_title_photo
        `)
    //  2. Show an invisible or floating text block that waits for the A button.
    //  Using DialogLayout.CENTER places it nicely over your artwork.
    game.showLongText("Insert smart title here [Press A to Start]", DialogLayout.Center)
    //  3. Once they press A, pass control over to your story dialogue setup
    introduction()
}

function gameSetup() {
    story.setSoundEnabled(true)
    story.setPagePauseLength(10000, 20000)
}

//  This will ONLY run after the story dialogue is completely finished.
function startGameplay() {
    
    //  1. Load the open-world tilemap asset
    //  (Replace 'tilemap1' with your actual tilemap name from the asset editor)
    tiles.setTilemap(tilemap`
        placeholder_tilemap
        `)
    //  2. Create the player sprite and place them in the world
    player_sprite = sprites.create(img`
            . . . . . . f f f f . . . . . .
            . . . . f f f 2 2 f f f . . . .
            . . . f f 2 2 2 2 2 2 f f . . .
            . . f f d d d d d d d d f f . .
            . . f d d f d d d d f d d f . .
            . . f d d f d d d d f d d f . .
            . . f d d d d d d d d d d f . .
            . . . f d d d d d d d d f . . .
            . . . . f f f f f f f f . . . .
            . . . . f 2 2 2 2 2 2 f . . . .
            . . . . f 2 2 2 2 2 2 f . . . .
            . . . . f 2 2 2 2 2 2 f . . . .
            . . . . f f f f f f f f . . . .
            . . . . . f f . . f f . . . . .
            `, SpriteKind.Player)
    //  3. Allow the player to walk around and make the camera follow them
    controller.moveSprite(player_sprite, 100, 100)
    scene.cameraFollowSprite(player_sprite)
}

let player_sprite : Sprite = null
let choice = ""
let player_name2 = ""
//  Create a global variable to hold the player's name across different scenes
let player_name = ""
titleScreen()
