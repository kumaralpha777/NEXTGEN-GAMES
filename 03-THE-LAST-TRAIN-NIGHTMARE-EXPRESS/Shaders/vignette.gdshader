shader_type canvas_item;
// Screen overlay: soft vignette, red damage/fear pulse and film grain.
uniform float damage = 0.0;
uniform float fear = 0.0;
uniform float darkness = 0.0;
uniform float grain = 0.04;

void fragment() {
	vec2 uv = UV - 0.5;
	float d = length(uv * vec2(1.0, 0.82));
	float vig = smoothstep(0.30, 0.84, d);
	float red_amt = clamp(damage + fear * 0.45 * (0.65 + 0.35 * sin(TIME * 4.5)), 0.0, 1.0);
	float edge = smoothstep(0.18, 0.80, d);
	vec3 col = mix(vec3(0.0), vec3(0.42, 0.02, 0.02), red_amt * edge);
	float alpha = vig * 0.70 + darkness * 0.55 + red_amt * edge * 0.80;
	float n = fract(sin(dot(UV * vec2(1123.4, 987.6) + vec2(TIME * 7.0, TIME * 3.0), vec2(12.9898, 78.233))) * 43758.5453);
	col += (n - 0.5) * grain;
	COLOR = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 0.96));
}
