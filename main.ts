//  A LOT OF VARIABLES
let player_sprite : Sprite = null
let choice = ""
let player_name = ""
let game_started = false
let title_prompt = textsprite.create("", 0, 0)
//  Initialize with actual TextSprite
title_prompt.destroy()
//  Immediately destroy the dummy
function show_title_screen() {
    
    scene.setBackgroundImage(assets.image`absolute_cynema`)
    //  Now reassign it - MakeCode knows it's a TextSprite
    title_prompt = textsprite.create("Press A to start", 0, 1)
    title_prompt.setPosition(80, 110)
}

//  Listen for the A button press to advance the title screen
//  Start the game narrative!
controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    
    if (!game_started) {
        game_started = true
        title_prompt.destroy()
        //  Remove the text from the screen
        gameSetup()
    }
    
})
function introScene() {
    
    story.printCharacterText("Well, well! Thank you for coming, uh...")
    player_name = game.askForString("[It seems your client has forgotten your name. Wow.]")
    story.printCharacterText("Right, thank you, " + player_name + " for coming!")
    story.printCharacterText("I'll just go over what you gotta do today.")
    scene.setBackgroundImage(assets.image`GRASS`)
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
        start_gameplay()
    } else if (choice == "Nah, I got this.") {
        story.printCharacterText("Marvellous! You're quite the fast learner, " + player_name)
        story.printCharacterText("Now, you've gotten the task proper, yeah?")
        story.printCharacterText("Just clear out the ghosts in the living room first. They're nasty.")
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
    
    tiles.setTilemap(tilemap`level1`)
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
    controller.moveSprite(player_sprite, 100, 100)
    scene.cameraFollowSprite(player_sprite)
}

function gameSetup() {
    story.setSoundEnabled(true)
    story.setPagePauseLength(10000, 20000)
    scene.setBackgroundImage(assets.image`gigachad_squidward`)
    introduction()
}

//  Start the game from the absolute beginning: the title screen!
show_title_screen()
