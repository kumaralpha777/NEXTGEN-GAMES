shader_type spatial;
// Night scenery seen through the train windows. Fog bands, a pale moon,
// passing silhouettes and lightning flashes. Unshaded and very cheap.
render_mode unshaded, cull_disabled, shadows_disabled;
uniform float speed = 0.10;
uniform float flash = 0.0;
uniform float haze = 0.35;

float hash(float n) { return fract(sin(n) * 43758.5453); }

void fragment() {
	vec2 uv = UV;
	float t = TIME * speed;
	// layered fog rolling past the window
	float band1 = sin((uv.x + t) * 5.0 + sin(uv.y * 4.0 + TIME * 0.15) * 1.6) * 0.5 + 0.5;
	float band2 = sin((uv.x * 2.0 + t * 1.9) + sin(uv.y * 6.0) * 1.2 + 1.3) * 0.5 + 0.5;
	float fog = smoothstep(0.25, 0.9, band1 * 0.6 + band2 * 0.4);
	float skyline = smoothstep(0.35, 0.62, uv.y);
	vec3 night = mix(vec3(0.008, 0.011, 0.028), vec3(0.085, 0.10, 0.15), fog * 0.55 + haze * 0.4);
	night += vec3(0.03, 0.035, 0.06) * skyline;
	// a pale moon low in the sky
	vec2 moon_uv = vec2(0.72 + 0.05 * sin(t * 0.3), 0.22);
	float md = length((uv - moon_uv) * vec2(1.6, 1.0));
	night += vec3(0.62, 0.62, 0.55) * smoothstep(0.11, 0.06, md) * 0.75;
	night += vec3(0.20, 0.22, 0.30) * smoothstep(0.42, 0.08, md) * 0.35;
	// passing poles / trees sliding across the view
	float col = floor(uv.x * 3.0 - TIME * speed * 2.6);
	float f = fract(uv.x * 3.0 - TIME * speed * 2.6);
	float pole = smoothstep(0.10, 0.02, abs(f - 0.5)) * step(0.45, hash(col));
	night = mix(night, vec3(0.004, 0.004, 0.008), pole * (1.0 - skyline * 0.8) * 0.92);
	// rain streaks
	float rain = step(0.992, hash(floor(uv.x * 70.0) + floor((uv.y + TIME * 1.7) * 22.0) * 17.0));
	night += vec3(0.10, 0.11, 0.13) * rain;
	// lightning
	night += vec3(0.55, 0.6, 0.8) * flash * (0.4 + fog * 0.8);
	ALBEDO = night;
	EMISSION = night * 1.35;
}
