"""

This variable here is the one for the uh uh uhhhh OH YEAH the player sprite

"""
def introScene():
    global player_name2, choice
    scene.set_background_color(2)
    # Placeholder background above, to replace with Joanna's background image later)
    game.set_dialog_text_color(8)
    # This is dialog colour for the owner, remember to make the other ghosts' colour 9 as a hint
    story.print_character_text("Well, well! Thank you for coming, uh...")
    player_name2 = game.ask_for_string("[It seems your client has forgotten your name.]")
    story.print_character_text("Right, thank you, " + player_name2 + " for coming!")
    story.print_character_text("I'll just go over what you gotta do today.")
    story.print_character_text("You should have your tools with you, right? Just slash at the ghosts when you see 'em.")
    story.print_character_text("Should be able ta' get your tools by hitting B.")
    story.print_character_text("They're pretty toxic, though. Run through them and I'm afraid you'll lose your soul.")
    story.print_character_text("That should be it, yeah? Questions?")
    story.show_player_choices("How do you know they're toxic?", "Nah, I got this.")
    choice = story.get_last_answer()
    if choice == "How do you know they're toxic?":
        game.set_dialog_text_color(8)
        story.print_character_text("Oh!")
        story.print_character_text("Um.")
        story.print_character_text("We'll just say I have a lot of experience.")
        story.print_character_text("*clears throat* Now, you've gotten the task proper, yeah?")
        story.print_character_text("Just clear out the ghosts in the living room first. They're nasty.")
        startGameplay()
    elif choice == "Nah, I got this.":
        game.set_dialog_text_color(8)
        story.print_character_text("Marvellous! You're quite the fast learner, " + player_name2)
        story.print_character_text("Now, you've gotten the task proper, yeah?")
        story.print_character_text("Just clear out the ghosts in the living room first. They're nasty.")
        startGameplay()
# Okay this next part is the actual story bit
def introduction():
    game.set_dialog_text_color(0)
    story.print_character_text("You're not sure how you ended up here.")
    story.print_character_text("Oh, right. Your overdue rent.")
    story.print_character_text("Unemployment and, well, brokeness has brought you to new lows.")
    story.print_character_text("Which is how you ended up here.")
    introScene()
# For the title screen
def titleScreen():
    # 1. Set your custom background image asset
    # (Replace 'title_art' with the actual name of your image asset from the editor)
    scene.set_background_image(assets.image("""
        placeholder_title_photo
        """))
    # 2. Show an invisible or floating text block that waits for the A button.
    # Using DialogLayout.CENTER places it nicely over your artwork.
    game.show_long_text("Insert smart title here [Press A to Start]",
        DialogLayout.CENTER)
    # 3. Once they press A, pass control over to your story dialogue setup
    introduction()
def gameSetup():
    story.set_sound_enabled(True)
    story.set_page_pause_length(10000, 20000)
# This will ONLY run after the story dialogue is completely finished.
def startGameplay():
    global player_sprite
    # 1. Load the open-world tilemap asset
    # (Replace 'tilemap1' with your actual tilemap name from the asset editor)
    tiles.set_tilemap(tilemap("""
        placeholder_tilemap
        """))
    # 2. Create the player sprite and place them in the world
    player_sprite = sprites.create(img("""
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
            """),
        SpriteKind.player)
    # 3. Allow the player to walk around and make the camera follow them
    controller.move_sprite(player_sprite, 100, 100)
    scene.camera_follow_sprite(player_sprite)

player_sprite: Sprite = None
choice = ""
player_name2 = ""
# Create a global variable to hold the player's name across different scenes
player_name = ""
titleScreen()