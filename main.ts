//  A LOT OF VARIABLES
let player_sprite : Sprite = null
let choice = ""
let player_name = ""
function show_title_screen() {
    scene.setBackgroundImage(assets.image`cover_art`)
    //  Title art is a placeholder for Joanna's eventual screen
    story.printText(`
            Insert smart title here
            [Press A to Start]
            `, 80, 60, 1, 15)
    gameSetup()
}

function introScene() {
    
    scene.setBackgroundColor(2)
    //  Placeholder background above, to replace with Joanna's background image later)
    story.printCharacterText("Well, well! Thank you for coming, uh...")
    player_name = game.askForString("[It seems your client has forgotten your name. Wow.]")
    story.printCharacterText("Right, thank you," + player_name + " for coming!")
    story.printCharacterText("I'll just go over what you gotta do today.")
    story.printCharacterText("You should have your tools with you, right? Just slash at the ghosts when you see 'em.")
    story.printCharacterText("Should be able ta' get your tools by hitting B")
    story.printCharacterText("They're pretty toxic, though. Run through them and I'm afraid you'll lose your soul.")
    story.printCharacterText("That should be it, yeah? Questions?")
    story.showPlayerChoices("How do you know they're toxic?", "Nah, I got this.")
    choice = story.getLastAnswer()
    if (choice == "How do you know they're toxic?") {
        story.printCharacterText("Oh!")
        story.printCharacterText("Um.")
        story.printCharacterText("We'll just say I have a lot of experience.")
        story.printCharacterText("*clears throat* Now, you've gotten the task proper, yeah?")
        story.printCharacterText("Just clear out the ghosts in the living room first. They're nasty.")
        //  Dialogue finishes, moves straight to gameplay map
        start_gameplay()
    } else if (choice == "Nah, I got this.") {
        story.printCharacterText("Marvellous! You're quite the fast learner, " + player_name)
        story.printCharacterText("Now, you've gotten the task proper, yeah?")
        story.printCharacterText("Just clear out the ghosts in the living room first. They're nasty.")
        //  Dialogue finishes, moves straight to gameplay map
        start_gameplay()
    }
    
}

function introduction() {
    scene.setBackgroundColor(15)
    game.setDialogTextColor(15)
    story.printCharacterText("You're not sure how you ended up here.")
    story.printCharacterText("Oh, right. Your overdue rent.")
    story.printCharacterText("Unemployment and, well, brokeness has brought you to new lows.")
    story.printCharacterText("Which is how you ended up here.")
    introScene()
}

function start_gameplay() {
    
    tiles.setTilemap(tilemap`
        level1
        `)
    //  Tilemap is a placeholder for Venice's eventual living room tilemap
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
    //  Allow the player to walk around and make the camera follow them
    controller.moveSprite(player_sprite, 100, 100)
    scene.cameraFollowSprite(player_sprite)
}

function gameSetup() {
    //  Make sure audio and text pause systems boot up properly
    story.setSoundEnabled(true)
    story.setPagePauseLength(10000, 20000)
    //  Start the actual narrative
    introduction()
}

//  Start the game from the absolute beginning: the title screen!
show_title_screen()
