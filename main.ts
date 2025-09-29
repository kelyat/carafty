player.onChat("craftygirl", function () {
    agent.teleportToPlayer()

    // --- Inventaire de l'agent ---
    agent.setItem(1, 64, 1) // stone
    agent.setItem(2, 64, 2) // oak planks
    agent.setItem(3, 64, 3) // cobblestone
    agent.setItem(4, 10, 4) // oak_sign
    agent.setItem(5, 32, 5) // torch
    agent.setItem(6, 32, 6) // glass
    agent.setItem(7, 3, 7)  // chest
    agent.setItem(8, 32, 8) // oak_fence
    agent.setItem(9, 5, 9)  // oak_door
    agent.setItem(10, 16, 10) // ladder
    agent.setItem(11, 8, 11)  // oak_trapdoor
    agent.setItem(12, 64, 12) // white_wool
    agent.setItem(13, 64, 13) // pink_wool
    agent.setItem(14, 64, 14) // light_blue_wool
    agent.setItem(15, 64, 15) // blue_wool
    agent.setItem(16, 64, 16) // yellow_wool
    agent.setItem(17, 64, 17) // red_wool
    agent.setItem(18, 64, 18) // green_wool
    agent.setItem(19, 64, 19) // mossy_cobblestone
    agent.setItem(20, 32, 20) // obsidian
    agent.setItem(21, 16, 21) // lantern
    agent.setItem(22, 32, 22) // glowstone
    agent.setItem(23, 32, 23) // iron_block
    agent.setItem(24, 16, 24) // diamond_block
    agent.setItem(25, 2, 25)  // red_bed
    agent.setItem(26, 1, 26)  // pink_bed
    agent.setItem(27, 1, 27)  // blue_bed

    // --- Construction de la route ---
    agent.setSlot(1)
    for (let i = 0; i < 20; i++) {
        agent.place(DOWN)
        agent.move(FORWARD, 1)
    }

    // --- Villa rose (Kélya) ---
    agent.teleportToPlayer()
    agent.move(FORWARD, 5)
    agent.setSlot(13)
    for (let x = 0; x < 5; x++) {
        for (let z = 0; z < 5; z++) {
            agent.place(DOWN)
            agent.move(FORWARD, 1)
        }
        agent.turn(RIGHT)
    }
    agent.setSlot(2)
    for (let layer = 0; layer < 3; layer++) {
        for (let i = 0; i < 5; i++) {
            agent.place(DOWN)
            agent.move(FORWARD, 1)
        }
        agent.turn(RIGHT)
    }

    // --- Villa bleu clair (Ann-Nessiah) ---
    agent.teleportToPlayer()
    agent.move(FORWARD, 12)
    agent.setSlot(14)
    for (let x = 0; x < 5; x++) {
        for (let z = 0; z < 5; z++) {
            agent.place(DOWN)
            agent.move(FORWARD, 1)
        }
        agent.turn(RIGHT)
    }

    // --- Villa bleu foncé (Naiïma) ---
    agent.teleportToPlayer()
    agent.move(FORWARD, 20)
    agent.setSlot(15)
    for (let x = 0; x < 6; x++) {
        for (let z = 0; z < 6; z++) {
            agent.place(DOWN)
            agent.move(FORWARD, 1)
        }
        agent.turn(RIGHT)
    }

    player.say("✅ Crafty Girl a été générée !")
})
player.onChat("run", function () {
	
})
