extends Node

func run(game) -> int:
	await get_tree().process_frame
	await get_tree().process_frame
	print("SMOKE: basic load OK")
	return 0
EOF