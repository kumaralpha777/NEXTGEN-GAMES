shader_type spatial;
// Soft procedural fog sheet used at the edges of the menu backdrop.
render_mode unshaded, blend_mix, depth_draw_never, cull_disabled, shadows_disabled;
uniform float opacity = 0.35;
uniform float speed = 0.03;
uniform vec3 tint : source_color = vec3(0.50, 0.55, 0.66);

void fragment() {
	vec2 p = UV * vec2(3.0, 2.0);
	float t = TIME * speed;
	float n = sin((p.x + t) * 2.1 + sin(p.y * 2.3 + TIME * 0.11) * 1.7) * 0.5 + 0.5;
	n *= sin((p.y * 1.3 - t * 0.7) + sin(p.x * 1.7) * 1.2) * 0.5 + 0.5;
	n = smoothstep(0.18, 0.85, n);
	float edge = smoothstep(0.0, 0.25, UV.x) * smoothstep(1.0, 0.75, UV.x)
		* smoothstep(0.0, 0.30, UV.y) * smoothstep(1.0, 0.55, UV.y);
	ALBEDO = tint;
	EMISSION = tint * 0.55;
	ALPHA = n * edge * opacity;
}
