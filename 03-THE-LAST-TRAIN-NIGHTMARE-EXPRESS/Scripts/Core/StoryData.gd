class_name StoryData
extends RefCounted
## All story content for THE LAST TRAIN: NIGHTMARE EXPRESS.
## Documents (DOCS) double as clue-log entries and readable inventory items.

const TITLE := "THE LAST TRAIN"
const SUBTITLE := "NIGHTMARE EXPRESS"

const CAR_NAMES := [
	"PASSENGER CAR", "SLEEPING CAR", "RESTROOM", "DINING CAR", "KITCHEN",
	"STORAGE CAR", "ENGINE ROOM", "CONDUCTOR'S CABIN", "MYSTERY CARRIAGE", "THE LAST CARRIAGE",
]

const ANNOUNCEMENTS := [
	"PLEASE REMAIN INSIDE THE TRAIN. THE LAST STATION IS NOT FOR THE LIVING.",
	"THE DINING CAR IS NOW CLOSED. THE DINING CAR HAS ALWAYS BEEN CLOSED.",
	"PASSENGERS ARE ASKED NOT TO LOOK AT THE WINDOWS WHEN THE TRAIN SLOWS.",
	"NEXT STOP: WREN'S HOLLOW. NEXT STOP: WREN'S HOLLOW. NEXT STOP: ...",
	"IF YOU HAVE LOST A LOVED ONE, PLEASE CHECK THE SLEEPING CAR.",
	"THE CONDUCTOR IS WALKING THE TRAIN. PLEASE KEEP YOUR VOICE DOWN.",
]

# ------------------------------------------------------------------ documents
const DOCS := {
	"ticket": {
		"name": "Ticket Stub - Berth 7", "icon": "ticket", "title": "TICKET STUB",
		"text": "NIGHTMARE LINE  -  SINGLE FARE\nBERTH 7  -  DESTINATION: ASHGROVE\n\nThe date has been scratched away with a fingernail.\n\nOn the back, in pencil:\n'You were not on the manifest.'",
	},
	"note_wake": {
		"name": "Boarding Notice", "icon": "note", "title": "BOARDING NOTICE",
		"text": "If you are reading this, you have missed your stop.\n\nKeep your voice down after midnight. The other passengers are light sleepers, and some of them are lighter than others.\n\nDo not look at the windows when the train slows.\n\nDo not get off at the last station. The last station is not for the living.\n\n- A friend who got off too late",
	},
	"note_case": {
		"name": "Card from the Suitcase", "icon": "note", "title": "CARD FROM THE SUITCASE",
		"text": "The lock answers to the year this line was opened. It is carved in brass by every door: 1913.\n\nInside: a brass key and a warning.\n\n'The Sleeping Car is quiet. That is how you know they are listening.'",
	},
	"note_manifest": {
		"name": "Passenger Manifest", "icon": "note", "title": "PASSENGER MANIFEST - SLEEPING CAR",
		"text": "BERTH 1  -  Mr. E. Crane  -  EYE\nBERTH 2  -  Miss A. Vale  -  BELL\nBERTH 3  -  Mrs. M. Hollow  -  MOON\nBERTH 4  -  THE GREY MAN  -  CROW\n\n(No ticket. No destination. Do not disturb after dark.)",
	},
	"note_riddle": {
		"name": "Riddle on the Strongbox", "icon": "note", "title": "RIDDLE ON THE STRONGBOX",
		"text": "CROW watches the MOON.\nEYE follows the CROW.\nBELL wakes the EYE.\n\nPress the berths in that order.",
	},
	"photo": {
		"name": "Photograph - The Last Departure", "icon": "photo", "title": "THE LAST DEPARTURE",
		"text": "Ashgrove Platform, 12 November 1913.\n\nForty-six people pose in front of the Nightmare Express. Someone has circled the driver's cab in red ink.\n\nOn the back: 'We never reached Wren's Hollow.'",
	},
	"note_diary": {
		"name": "Torn Diary Page", "icon": "note", "title": "TORN DIARY PAGE",
		"text": "Third night. The clocks in the dining car read 11:40. They always read 11:40.\n\nMother says the train will stop when we have paid for our seats. I don't remember buying a ticket. I don't remember my name.\n\nThe man in the hat says my name is Ada. He says I must keep humming so he can find me.\n\n- Ada, berth 2",
	},
	"note_maintenance": {
		"name": "Maintenance Slip", "icon": "note", "title": "MAINTENANCE SLIP",
		"text": "Fuse F-3 pulled from the lighting bus. Socket left empty on purpose.\n\n- The Conductor\n\nP.S. The Dining Car door runs on the same bus. If you want supper, find my spare and put it back.",
	},
	"note_menu": {
		"name": "Dining Car Menu", "icon": "note", "title": "DINING CAR - THE LAST SUPPER",
		"text": "Oxtail Soup . . . . . . . . . . . . . . 5\nRoast Pheasant . . . . . . . . . . . . 4\nBlack Forest Cake . . . . . . . . . 7\n\nThe register remembers every order: soup first, then the main, then dessert.",
	},
	"note_chef": {
		"name": "Cook's Note", "icon": "note", "title": "COOK'S NOTE",
		"text": "Nobody has ordered in forty years. I keep cooking.\n\nIf I stop, I will look at the food, and then I will smell it.\n\nThe STAFF key is in the register. The register code is the last supper - the prices, in the order we serve them.",
	},
	"ledger_page": {
		"name": "Page Torn from the Ledger", "icon": "note", "title": "PAGE TORN FROM THE LEDGER",
		"text": "Three pieces of the old engine were pawned the night we sailed:\n\nThe GEAR sleeps where the soup was made.\nThe LANTERN waits where the last supper was served.\nThe LEVER lies in the dark store.\n\nPut them back in the cabinet, and the cabinet will give you the crank for the engine gate.",
	},
	"note_wiring": {
		"name": "Breaker Notice", "icon": "note", "title": "BREAKER NOTICE",
		"text": "Start the PUMP.\nThen the LIGHTS.\nThen the RADIO.\n\nNever the BOILER. The boiler took them all.",
	},
	"ledger": {
		"name": "The Conductor's Ledger", "icon": "ledger", "title": "THE CONDUCTOR'S LEDGER",
		"text": "12 November 1913. The 23:40 from Ashgrove.\n\nThe bridge at Wren's Hollow was not there. Forty-six souls went into the black water.\n\nThe Company would not let them go, so I drive. I have driven for a hundred years. My lantern is heavy. My post passes to whoever signs the ledger in the last carriage.\n\nDo not sign it, unless you mean to stay.\n\n- J. Hollow, Conductor",
	},
	"note_telegraph": {
		"name": "Engine Telegraph Card", "icon": "note", "title": "ENGINE TELEGRAPH CARD",
		"text": "To hold the train, set the telegraph:\n\nBRAKE to 1.\nTHROTTLE to 3.\nREVERSE to 2.\n\nBrave the dark and you will see the morning.\n\n- J. H.",
	},
	"note_lullaby": {
		"name": "Record Label - Ashgrove Lullaby", "icon": "note", "title": "RECORD LABEL: 'THE ASHGROVE LULLABY'",
		"text": "Ada's lullaby, played on the night of the crossing:\n\nHIGH, LOW, MID, HIGH.\n\n'Ada hummed it as the water came in. The tuning box remembers.'\n\nSing it to the tuning box and the carriage will open its heart.",
	},
	"note_entity": {
		"name": "Warning Scratched in the Wall", "icon": "note", "title": "WARNING SCRATCHED IN THE WALL",
		"text": "IT HAS NO FACE BECAUSE IT WEARS OURS.\n\nLIGHT HURTS IT. SHINE YOUR LAMP IN ITS EYES AND IT WILL RECOIL.\n\nIT CANNOT ENTER THE LAST CARRIAGE.",
	},
	"page_1": {
		"name": "Memory Page I - The Crossing", "icon": "page", "title": "MEMORY PAGE I - THE CROSSING",
		"text": "The Nightmare Express left Ashgrove at 23:40 on 12 November 1913 with forty-six passengers and one conductor.\n\nAt 00:12 the bridge at Wren's Hollow gave way. The Company had not repaired it. The Company had forgotten the line existed.",
	},
	"page_2": {
		"name": "Memory Page II - The Bargain", "icon": "page", "title": "MEMORY PAGE II - THE BARGAIN",
		"text": "The Company made a bargain with something older than the railway.\n\nThe train would never stop, and the dead would never leave their seats. In return, the Company would always have one conductor who remembered the living world.\n\nThe conductor's lantern holds the bargain.",
	},
	"page_3": {
		"name": "Memory Page III - Berth 7", "icon": "page", "title": "MEMORY PAGE III - BERTH 7",
		"text": "There are only four berths in the Sleeping Car. Berth 7 was never sold.\n\nIt is the conductor's berth, kept for the one passenger who boards with an old ticket and a choice.\n\nThe train brought you here because the Conductor is tired. The bargain can end two ways: pull the brake and let the lantern go dark, or take his place and keep the wheel turning.",
	},
}

# ---------------------------------------------------------------------- items
const ITEMS := {
	"brass_key": {"name": "Brass Carriage Key", "icon": "brass_key", "kind": "key",
		"desc": "Opens the door to the Sleeping Car. Warm, as if it was just held by someone."},
	"iron_key": {"name": "Staff Key", "icon": "iron_key", "kind": "key",
		"desc": "A heavy iron key stamped STAFF. Opens the door from the Dining Car to the Kitchen."},
	"master_key": {"name": "Conductor's Master Key", "icon": "master_key", "kind": "key",
		"desc": "Opens every door on the train, including the one the Company wanted sealed."},
	"fuse": {"name": "Ceramic Fuse", "icon": "fuse", "kind": "puzzle",
		"desc": "A 30-amp fuse, wound with new copper. It fits the F-3 socket."},
	"gear": {"name": "Brass Gear", "icon": "gear", "kind": "puzzle",
		"desc": "Toothed and greasy. Part of the old engine."},
	"lantern": {"name": "Signal Lantern", "icon": "lantern", "kind": "puzzle",
		"desc": "A conductor's lantern with a red glass lens. The flame inside is not burning. It is waiting."},
	"lever": {"name": "Telegraph Lever", "icon": "lever", "kind": "puzzle",
		"desc": "A brass-handled lever pulled from the engine telegraph."},
	"crank": {"name": "Engine Crank", "icon": "crank", "kind": "puzzle",
		"desc": "A slot-headed crank from the parts cabinet. It fits the engine room gate."},
	"crowbar": {"name": "Crowbar", "icon": "crowbar", "kind": "tool",
		"desc": "Bent steel. Good for jammed doors and bad thoughts."},
	"knife": {"name": "Kitchen Knife", "icon": "knife", "kind": "tool",
		"desc": "Sharp enough to matter. Keep it close, even if it only helps you feel brave."},
	"medkit": {"name": "Medical Kit", "icon": "medkit", "kind": "heal",
		"desc": "Bandages and a brown bottle. Restores 50 health. Use it from the inventory."},
	"battery": {"name": "Battery Cell", "icon": "battery", "kind": "battery",
		"desc": "A spare lantern cell. Restores 45% flashlight charge. Use it from the inventory."},
	"seal": {"name": "Seal of the Last Carriage", "icon": "seal", "kind": "puzzle",
		"desc": "A wax seal in the shape of a train between two hands. The Final Carriage door knows it."},
}

const USABLE_ITEMS := ["medkit", "battery"]

# ------------------------------------------------------------------- chapters
const CHAPTERS := {
	1: {
		"title": "THE EMPTY COMPARTMENT",
		"tagline": "You wake on a train that should have reached its station hours ago.",
		"card": [
			"The 23:40 from Ashgrove was supposed to take twenty minutes.",
			"You open your eyes. The seat beneath you is cold. The carriage is almost empty.",
			"'PLEASE REMAIN INSIDE THE TRAIN. THE LAST STATION IS NOT FOR THE LIVING.'",
		],
		"proceed": "Proceed to the Sleeping Car.",
	},
	2: {
		"title": "THE SILENT PASSENGERS",
		"tagline": "Some of the passengers never got off. Some of them never got on.",
		"card": [
			"The Sleeping Car smells of wet wool and old rain.",
			"Every berth is made. Every curtain is drawn.",
			"Somewhere ahead, someone is humming.",
		],
		"proceed": "Pass through the powered door to the Dining Car.",
	},
	3: {
		"title": "THE LOCKED CARRIAGE",
		"tagline": "Supper was served forty years ago. The bill is still due.",
		"card": [
			"Eleven forty. Every clock in the Dining Car reads 11:40.",
			"The tables are laid for forty-six. The food is still warm.",
			"Something moves in the Kitchen. It is trying to be quiet.",
		],
		"proceed": "Open the engine gate with the crank.",
	},
	4: {
		"title": "THE CONDUCTOR'S SECRET",
		"tagline": "He has been driving this train for a hundred years.",
		"card": [
			"The Engine Room is hot and breathing.",
			"Behind the next door is the cabin of the man who walks the train.",
			"He wrote everything down. That was his mistake.",
		],
		"proceed": "Run. Unlock the Mystery Carriage with the Master Key.",
	},
	5: {
		"title": "THE TRAIN THAT NEVER STOPS",
		"tagline": "The darkest carriage holds the thing that keeps them all in their seats.",
		"card": [
			"The Mystery Carriage has no windows.",
			"The Company built something here to keep the dead in their seats.",
			"It has no face, because it has worn all of ours.",
		],
		"proceed": "Unlock the Final Carriage with the Seal.",
	},
	6: {
		"title": "THE LAST STATION",
		"tagline": "Every journey ends. Some end at a platform. Some end at a choice.",
		"card": [
			"The last carriage is warm. Candles burn without smoke.",
			"Three pages lie waiting on the altar. The truth is written on them.",
			"One choice remains. The train is listening.",
		],
		"proceed": "Make the final decision.",
	},
}

# Objective steps: [flag, text]. The first flag that is not set is the current objective.
const STEPS := {
	1: [["f1_flash", "Turn on your flashlight."],
		["f1_clue", "Search the compartment for clues."],
		["f1_code", "Open the locked suitcase. The line's founding year is carved by the doors."],
		["f1_door", "Unlock the door to the Sleeping Car."]],
	2: [["f2_manifest", "Find the Passenger Manifest in the Sleeping Car."],
		["f2_riddle", "Read the riddle on the Strongbox."],
		["f2_strongbox", "Open the Strongbox with the symbol order."],
		["f2_power", "Find the empty fuse socket and restore the power."],
		["f2_diary", "Search the Restroom."]],
	3: [["f3_dining", "Search the Dining Car for clues."],
		["f3_register", "Open the cash register with the price of the last supper."],
		["f3_staff", "Unlock the STAFF door to the Kitchen."],
		["f3_kitchen", "Find a crowbar and the brass gear in the Kitchen."],
		["f3_storage", "Force the jammed door to the Storage Car."],
		["f3_cabinet", "Fit the three engine parts into the parts cabinet."],
		["f3_gate", "Open the engine gate with the crank."]],
	4: [["f4_power", "Restore power in the Engine Room. Follow the Breaker Notice."],
		["f4_ledger", "Enter the Conductor's Cabin and find his ledger."],
		["f4_telegraph", "Set the engine telegraph: Brake 1, Throttle 3, Reverse 2."],
		["f4_mystery", "Escape the Conductor. Unlock the Mystery Carriage."]],
	5: [["f5_enter", "Enter the Mystery Carriage."],
		["f5_lullaby", "Play the phonograph, then set the tuning box to the Ashgrove Lullaby."],
		["f5_seal", "Take the Seal and unlock the Final Carriage. Use your flashlight to stagger the Entity."]],
	6: [["f6_pages", "Collect the three Memory Pages."],
		["f6_truth", "Lay the pages on the altar and read the truth."],
		["f6_decision", "Make the final decision."]],
}

# -------------------------------------------------------------------- puzzles
const PUZZLES := {
	"suitcase": {"type": "combo", "title": "LUGGAGE LOCK", "length": 4, "code": "1913",
		"hint": "Four digits. The year the line was opened.",
		"help": "A brass plate by every carriage door reads: NIGHTMARE LINE - EST. 1913."},
	"register": {"type": "combo", "title": "CASH REGISTER", "length": 3, "code": "547",
		"hint": "The last supper: soup, then the main, then dessert.",
		"help": "Oxtail Soup 5  -  Roast Pheasant 4  -  Black Forest Cake 7."},
	"strongbox": {"type": "symbols", "title": "STRONGBOX", "options": ["moon", "crow", "eye", "bell"],
		"labels": ["MOON", "CROW", "EYE", "BELL"], "solution": ["moon", "crow", "eye", "bell"],
		"hint": "Crow watches the Moon. Eye follows the Crow. Bell wakes the Eye."},
	"breaker": {"type": "sequence", "title": "BREAKER PANEL", "options": ["pump", "lights", "radio", "boiler"],
		"labels": ["PUMP", "LIGHTS", "RADIO", "BOILER"], "solution": ["pump", "lights", "radio"],
		"hint": "PUMP, then LIGHTS, then RADIO. Never the BOILER."},
	"telegraph": {"type": "dials", "title": "ENGINE TELEGRAPH", "labels": ["BRAKE", "THROTTLE", "REVERSE"],
		"max": 4, "solution": [1, 3, 2],
		"hint": "Brake 1, Throttle 3, Reverse 2. (Read the Engine Telegraph Card.)"},
	"tuning": {"type": "tuning", "title": "TUNING BOX", "slots": 4, "values": ["low", "mid", "high"],
		"value_labels": ["LOW", "MID", "HIGH"], "solution": ["high", "low", "mid", "high"],
		"hint": "The Ashgrove Lullaby: HIGH, LOW, MID, HIGH."},
}

# -------------------------------------------------------------------- endings
const ENDINGS := {
	"brake": {
		"id": "brake", "title": "THE TRAIN STOPS", "music": "music_ending_loop",
		"lines": [
			"You pull the brake. Somewhere ahead, for the first time in a century, wheels scream against steel.",
			"The lantern on the altar gutters out. In the dark, forty-six voices sigh - not in sorrow, but in relief.",
			"When the doors open, there is a platform. Real rain. Real air. A sign that says ASHGROVE, and a clock that finally reads 00:13.",
			"A small girl in a blue coat steps down and turns to wave. Then there is only morning.",
		],
		"epitaph": "THE LAST STATION WAS FOR THE LIVING AFTER ALL.",
	},
	"conductor": {
		"id": "conductor", "title": "THE NEW CONDUCTOR", "music": "music_final_loop",
		"lines": [
			"You sign the ledger. Your name appears in ink that was always there.",
			"The lantern finds your hand. It is heavier than you imagined, and it fits perfectly.",
			"Forty-six faces turn toward you in the dark. They are waiting for the announcement.",
			"You clear your throat. The train rolls on. The last station is not for the living - and now, neither are you.",
		],
		"epitaph": "YOU WILL SEE THEM AGAIN. EVERY NIGHT AT 23:40.",
	},
}

const FINAL_LINES := [
	"PAGE I: The Company let forty-six people drown at Wren's Hollow, and then forgot them.",
	"PAGE II: Something older than the railway kept the train running. One conductor must always remember.",
	"PAGE III: Berth 7 was never sold. It was kept for you - the passenger who could choose.",
	"The brake handle waits on the left. The ledger lies open on the right.",
]


# ------------------------------------------------------------------- helpers
static func is_doc(id: String) -> bool:
	return DOCS.has(id)


static func get_item(id: String) -> Dictionary:
	if DOCS.has(id):
		var d: Dictionary = DOCS[id]
		return {"name": d["name"], "icon": d["icon"], "kind": "clue", "desc": d["title"] + " - readable clue. Open it from the inventory to read again.", "doc": id}
	if ITEMS.has(id):
		return ITEMS[id]
	return {"name": id.capitalize(), "icon": "note", "kind": "item", "desc": ""}


static func chapter(n: int) -> Dictionary:
	return CHAPTERS.get(clampi(n, 1, 6), CHAPTERS[1])


static func chapter_start_pos(n: int) -> Array:
	match clampi(n, 1, 6):
		1: return [0.0, 0.05, -2.4]
		2: return [0.0, 0.05, -15.2]
		3: return [0.0, 0.05, -43.2]
		4: return [0.0, 0.05, -85.2]
		5: return [0.0, 0.05, -113.2]
		6: return [0.0, 0.05, -127.4]
	return [0.0, 0.05, -2.4]


static func chapter_start_yaw(_n: int) -> float:
	return 0.0


static func preset_for(chapter: int) -> Dictionary:
	## Inventory + flags a normal playthrough holds when a chapter begins.
	var flags: Array = []
	var inv: Dictionary = {}
	var add_flags := func(new_flags: Array): flags.append_array(new_flags)
	var add_docs := func(ids: Array): for id in ids: inv[id] = 1
	if chapter >= 2:
		add_flags.call(["f1_flash", "f1_clue", "f1_code", "f1_door"])
		add_docs.call(["ticket", "note_wake", "note_case"])
	if chapter >= 3:
		add_flags.call(["f2_manifest", "f2_riddle", "f2_strongbox", "f2_power", "f2_diary"])
		add_docs.call(["photo", "note_manifest", "note_riddle", "note_diary", "note_maintenance"])
	if chapter >= 4:
		add_flags.call(["f3_dining", "f3_register", "f3_staff", "f3_kitchen", "f3_storage", "f3_cabinet", "f3_gate"])
		add_docs.call(["note_menu", "note_chef", "ledger_page"])
		inv["crowbar"] = 1
		inv["knife"] = 1
	if chapter >= 5:
		add_flags.call(["f4_power", "f4_ledger", "f4_telegraph", "f4_mystery"])
		add_docs.call(["note_wiring", "ledger", "note_telegraph"])
		inv["master_key"] = 1
	if chapter >= 6:
		add_flags.call(["f5_enter", "f5_lullaby", "f5_seal"])
		add_docs.call(["note_lullaby", "note_entity"])
		inv["seal"] = 1
	return {"flags": flags, "inventory": inv}
