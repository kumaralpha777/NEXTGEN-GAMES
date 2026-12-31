shader_type spatial;
// Animated river water for Ultimate Open World Car Life.
uniform vec3 deep_color : source_color = vec3(0.04, 0.19, 0.28);
uniform vec3 light_color : source_color = vec3(0.35, 0.55, 0.68);
uniform float wave_scale = 0.32;
uniform float wave_speed = 1.1;

varying vec3 world_pos;

void vertex() {
	world_pos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	VERTEX.y += sin(world_pos.x * 0.25 + TIME * 1.3) * 0.04 + cos(world_pos.z * 0.3 - TIME) * 0.04;
}

void fragment() {
	float w = sin(world_pos.x * wave_scale + TIME * wave_speed) * 0.5 + sin(world_pos.z * wave_scale * 1.4 - TIME * wave_speed * 0.8) * 0.5;
	float sparkle = pow(max(0.0, sin(world_pos.x * 1.7 + world_pos.z * 1.3 + TIME * 2.2)), 12.0);
	ALBEDO = mix(deep_color, light_color, 0.3 + 0.22 * w + sparkle * 0.4);
	ROUGHNESS = 0.1;
	METALLIC = 0.35;
	SPECULAR = 0.7;
}
