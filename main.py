# A LOT OF VARIABLES
player_sprite: Sprite = None
choice = ""
player_name = ""

def show_title_screen():
    scene.set_background_image(assets.image("""cover_art"""))
    
    # Title art is a placeholder for Joanna's eventual screen
    story.print_text("""
            Insert smart title here
            [Press A to Start]
            """, 80, 60, 1, 15)
    gameSetup()

def introScene():
    global player_name, choice
    scene.set_background_color(2)
    # Placeholder background above, to replace with Joanna's background image later)
    story.print_character_text("Well, well! Thank you for coming, uh...")
    player_name = game.ask_for_string("[It seems your client has forgotten your name. Wow.]")
    story.print_character_text("Right, thank you," + player_name + " for coming!")
    story.print_character_text("I'll just go over what you gotta do today.")
    story.print_character_text("You should have your tools with you, right? Just slash at the ghosts when you see 'em.")
    story.print_character_text("Should be able ta' get your tools by hitting B")
    story.print_character_text("They're pretty toxic, though. Run through them and I'm afraid you'll lose your soul.")
    story.print_character_text("That should be it, yeah? Questions?")
    story.show_player_choices("How do you know they're toxic?", "Nah, I got this.")
    choice = story.get_last_answer()
    if choice == "How do you know they're toxic?":
        story.print_character_text("Oh!")
        story.print_character_text("Um.")
        story.print_character_text("We'll just say I have a lot of experience.")
        story.print_character_text("*clears throat* Now, you've gotten the task proper, yeah?")
        story.print_character_text("Just clear out the ghosts in the living room first. They're nasty.")
        # Dialogue finishes, moves straight to gameplay map
        start_gameplay()
    elif choice == "Nah, I got this.":
        story.print_character_text("Marvellous! You're quite the fast learner, " + player_name)
        story.print_character_text("Now, you've gotten the task proper, yeah?")
        story.print_character_text("Just clear out the ghosts in the living room first. They're nasty.")
        # Dialogue finishes, moves straight to gameplay map
        start_gameplay()

def introduction():
    scene.set_background_color(15)
    game.set_dialog_text_color(15)
    story.print_character_text("You're not sure how you ended up here.")
    story.print_character_text("Oh, right. Your overdue rent.")
    story.print_character_text("Unemployment and, well, brokeness has brought you to new lows.")
    story.print_character_text("Which is how you ended up here.")
    introScene()

def start_gameplay():
    global player_sprite
    tiles.set_tilemap(tilemap("""
        level1
        """))
    # Tilemap is a placeholder for Venice's eventual living room tilemap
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
    # Allow the player to walk around and make the camera follow them
    controller.move_sprite(player_sprite, 100, 100)
    scene.camera_follow_sprite(player_sprite)

def gameSetup():
    # Make sure audio and text pause systems boot up properly
    story.set_sound_enabled(True)
    story.set_page_pause_length(10000, 20000)
    # Start the actual narrative
    introduction()

# Start the game from the absolute beginning: the title screen!
show_title_screen()