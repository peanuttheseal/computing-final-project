def introScene():
    game.set_dialog_text_color(8)
    story.print_character_text("You're not sure how you ended up here.")
    story.print_character_text("Oh, right. Your overdue rent.")
    story.print_character_text("Unemployment and, well, brokeness has brought you to new lows.")
    story.print_character_text("Which is how you ended up here.")
    firstScene()

def firstScene():
    scene.set_background_color(2)
    # Placeholder background above, to replace with Joanna's background image later)
    game.set_dialog_text_color(0) 
    story.print_character_text("Well, well! Thank you for coming, uh...")
    player_name = game.ask_for_string("[It seems your client has forgotten your name. How professional.]")
    story.print_character_text("Right, thank you," + player_name +" for coming!")
    story.print_character_text("I'll just go over what you gotta do today.")
    story.print_character_text("You should have your tools with you, right? Just slash at the ghosts when you see 'em.")
    story.print_character_text("Should be able ta' get your tools by hitting B")
    story.print_character_text("They're pretty toxic, though. Run through them and I'm afraid you'll lose your soul.")
    story.print_character_text("That should be it, yeah? Questions?")
    story.show_player_choices("How do you know they're toxic?", "Nah, I got this.")
    choice = story.get_last_answer()

    if choice == "Left":
        story.print_character_text("You go Left")
        secondSceneA()

    elif choice == "Right":
        story.print_character_text("You go Right")
        secondSceneB()

def gameSetup():
    story.set_sound_enabled(True)
    story.set_page_pause_length(10000, 20000)

introScene()
