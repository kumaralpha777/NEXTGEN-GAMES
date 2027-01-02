shader_type canvas_item;
// Dark slat overlay shown while the player hides in a cupboard or under furniture.
uniform float amount = 0.0;

void fragment() {
	float slats = smoothstep(0.56, 0.50, abs(fract(UV.y * 16.0) - 0.5));
	float bars = smoothstep(0.02, 0.06, abs(fract(UV.x * 9.0) - 0.5));
	float dark = mix(0.93, 0.42, slats * bars);
	float alpha = mix(0.0, 1.0, amount) * dark;
	COLOR = vec4(0.01, 0.008, 0.008, alpha);
}
