class_name MeshKit
extends RefCounted
## Small procedural mesh toolkit. Coordinates are world coordinates.
## Godot front faces use clockwise winding (seen from outside).
## For a triangle (a, b, c) the geometric front normal is cross(c - a, b - a).


class Builder:
	var streams: Dictionary = {}
	var order: Array = []

	func st(key: String) -> SurfaceTool:
		if not streams.has(key):
			var s := SurfaceTool.new()
			s.begin(Mesh.PRIMITIVE_TRIANGLES)
			streams[key] = s
			order.append(key)
		return streams[key]

	func _vert(s: SurfaceTool, p: Vector3, n: Vector3, uv: Vector2) -> void:
		s.set_normal(n)
		s.set_uv(uv)
		s.add_vertex(p)

	func _vertc(s: SurfaceTool, p: Vector3, n: Vector3, uv: Vector2, c: Color) -> void:
		s.set_normal(n)
		s.set_uv(uv)
		s.set_color(c)
		s.add_vertex(p)

	func tri(key: String, a: Vector3, b: Vector3, c: Vector3, n: Vector3,
			ua: Vector2 = Vector2.ZERO, ub: Vector2 = Vector2.ZERO, uc: Vector2 = Vector2.ZERO) -> void:
		var s := st(key)
		_vert(s, a, n, ua)
		_vert(s, b, n, ub)
		_vert(s, c, n, uc)

	func quad(key: String, a: Vector3, b: Vector3, c: Vector3, d: Vector3, n: Vector3,
			ua: Vector2 = Vector2.ZERO, ub: Vector2 = Vector2.ZERO, uc: Vector2 = Vector2.ZERO, ud: Vector2 = Vector2.ZERO) -> void:
		var s := st(key)
		_vert(s, a, n, ua)
		_vert(s, b, n, ub)
		_vert(s, c, n, uc)
		_vert(s, a, n, ua)
		_vert(s, c, n, uc)
		_vert(s, d, n, ud)

	func tri_c(key: String, a: Vector3, b: Vector3, c: Vector3, n: Vector3, col: Color,
			ua: Vector2 = Vector2.ZERO, ub: Vector2 = Vector2.ZERO, uc: Vector2 = Vector2.ZERO) -> void:
		var s := st(key)
		_vertc(s, a, n, ua, col)
		_vertc(s, b, n, ub, col)
		_vertc(s, c, n, uc, col)

	func quad_c(key: String, a: Vector3, b: Vector3, c: Vector3, d: Vector3, n: Vector3, col: Color,
			ua: Vector2 = Vector2.ZERO, ub: Vector2 = Vector2.ZERO, uc: Vector2 = Vector2.ZERO, ud: Vector2 = Vector2.ZERO) -> void:
		var s := st(key)
		_vertc(s, a, n, ua, col)
		_vertc(s, b, n, ub, col)
		_vertc(s, c, n, uc, col)
		_vertc(s, a, n, ua, col)
		_vertc(s, c, n, uc, col)
		_vertc(s, d, n, ud, col)

	## Axis aligned box. Side faces use `key`, the top face uses `top_key` (or `key`).
	func box(key: String, x0: float, y0: float, z0: float, x1: float, y1: float, z1: float,
			uv_w: float = 8.0, uv_h: float = 8.0, top_key: String = "", v_offset: float = 0.0) -> void:
		var dy := y1 - y0
		var u0x := x0 / uv_w
		var u1x := x1 / uv_w
		var u0z := z0 / uv_w
		var u1z := z1 / uv_w
		var v0 := v_offset
		var v1 := v_offset + dy / uv_h
		quad(key, Vector3(x1, y1, z1), Vector3(x1, y1, z0), Vector3(x1, y0, z0), Vector3(x1, y0, z1), Vector3(1, 0, 0),
			Vector2(u1z, v0), Vector2(u0z, v0), Vector2(u0z, v1), Vector2(u1z, v1))
		quad(key, Vector3(x0, y1, z0), Vector3(x0, y1, z1), Vector3(x0, y0, z1), Vector3(x0, y0, z0), Vector3(-1, 0, 0),
			Vector2(u0z, v0), Vector2(u1z, v0), Vector2(u1z, v1), Vector2(u0z, v1))
		quad(key, Vector3(x0, y1, z1), Vector3(x1, y1, z1), Vector3(x1, y0, z1), Vector3(x0, y0, z1), Vector3(0, 0, 1),
			Vector2(u0x, v0), Vector2(u1x, v0), Vector2(u1x, v1), Vector2(u0x, v1))
		quad(key, Vector3(x1, y1, z0), Vector3(x0, y1, z0), Vector3(x0, y0, z0), Vector3(x1, y0, z0), Vector3(0, 0, -1),
			Vector2(u1x, v0), Vector2(u0x, v0), Vector2(u0x, v1), Vector2(u1x, v1))
		var tk := key if top_key == "" else top_key
		quad(tk, Vector3(x0, y1, z0), Vector3(x1, y1, z0), Vector3(x1, y1, z1), Vector3(x0, y1, z1), Vector3(0, 1, 0),
			Vector2(x0 / uv_w, z0 / uv_w), Vector2(x1 / uv_w, z0 / uv_w), Vector2(x1 / uv_w, z1 / uv_w), Vector2(x0 / uv_w, z1 / uv_w))

	func box_center(key: String, c: Vector3, size: Vector3, uv_w: float = 1.0, uv_h: float = 1.0, top_key: String = "") -> void:
		box(key, c.x - size.x * 0.5, c.y - size.y * 0.5, c.z - size.z * 0.5,
			c.x + size.x * 0.5, c.y + size.y * 0.5, c.z + size.z * 0.5, uv_w, uv_h, top_key)

	## Flat upward facing rectangle in the XZ plane.
	func flat(key: String, x0: float, z0: float, x1: float, z1: float, y: float, uv_scale: float = 8.0) -> void:
		quad(key, Vector3(x0, y, z0), Vector3(x1, y, z0), Vector3(x1, y, z1), Vector3(x0, y, z1), Vector3(0, 1, 0),
			Vector2(x0 / uv_scale, z0 / uv_scale), Vector2(x1 / uv_scale, z0 / uv_scale),
			Vector2(x1 / uv_scale, z1 / uv_scale), Vector2(x0 / uv_scale, z1 / uv_scale))

	## Upward ribbon along a polyline (used for roads, bridges, rails).
	func ribbon(key: String, pts: PackedVector3Array, half_w: float, uv_scale: float = 8.0, y_off: float = 0.0) -> void:
		for i in range(pts.size() - 1):
			var p0 := pts[i]
			var p1 := pts[i + 1]
			var d := p1 - p0
			d.y = 0.0
			if d.length_squared() < 0.0001:
				continue
			d = d.normalized()
			var right := Vector3(-d.z, 0.0, d.x)
			var l0 := p0 - right * half_w + Vector3(0, y_off, 0)
			var r0 := p0 + right * half_w + Vector3(0, y_off, 0)
			var l1 := p1 - right * half_w + Vector3(0, y_off, 0)
			var r1 := p1 + right * half_w + Vector3(0, y_off, 0)
			# clockwise from above: left-start, left-end, right-end, right-start
			quad(key, l0, l1, r1, r0, Vector3(0, 1, 0),
				Vector2(l0.x / uv_scale, l0.z / uv_scale), Vector2(l1.x / uv_scale, l1.z / uv_scale),
				Vector2(r1.x / uv_scale, r1.z / uv_scale), Vector2(r0.x / uv_scale, r0.z / uv_scale))

	## Thin ribbon raised above the ground with top and two side faces (bridge rails, curbs).
	func low_wall(key: String, pts: PackedVector3Array, offset: float, height: float, thickness: float, uv_w: float = 4.0) -> void:
		for i in range(pts.size() - 1):
			var p0 := pts[i]
			var p1 := pts[i + 1]
			var d := p1 - p0
			d.y = 0.0
			if d.length_squared() < 0.0001:
				continue
			d = d.normalized()
			var right := Vector3(-d.z, 0.0, d.x)
			var a0 := p0 + right * offset
			var a1 := p1 + right * offset
			var b0 := a0 + right * thickness
			var b1 := a1 + right * thickness
			var h := Vector3(0, height, 0)
			# top (clockwise from above: left-start, left-end, right-end, right-start)
			quad(key, a0 + h, a1 + h, b1 + h, b0 + h, Vector3(0, 1, 0),
				Vector2(0, 0), Vector2(0, p1.distance_to(p0) / uv_w), Vector2(thickness / uv_w, p1.distance_to(p0) / uv_w), Vector2(thickness / uv_w, 0))
			# outer side
			if offset < 0.0:
				quad(key, a0, a1, a1 + h, a0 + h, -right,
					Vector2(0, 0), Vector2(1, 0), Vector2(1, height / uv_w), Vector2(0, height / uv_w))
			else:
				quad(key, b0 + h, b1 + h, b1, b0, right,
					Vector2(0, height / uv_w), Vector2(1, height / uv_w), Vector2(1, 0), Vector2(0, 0))

	func cylinder_y(key: String, cx: float, cz: float, y0: float, y1: float, r: float, segs: int = 8, cap_key: String = "", r_top: float = -1.0) -> void:
		if r_top < 0.0:
			r_top = r
		for i in segs:
			var a0 := TAU * float(i) / float(segs)
			var a1 := TAU * float(i + 1) / float(segs)
			var d0 := Vector3(cos(a0), 0, sin(a0))
			var d1 := Vector3(cos(a1), 0, sin(a1))
			var p00 := Vector3(cx, y0, cz) + d0 * r
			var p01 := Vector3(cx, y0, cz) + d1 * r
			var p10 := Vector3(cx, y1, cz) + d0 * r_top
			var p11 := Vector3(cx, y1, cz) + d1 * r_top
			var nm := (d0 + d1).normalized()
			# Viewed from outside, clockwise: p00, p01, p11, p10
			quad(key, p00, p01, p11, p10, nm,
				Vector2(float(i) / segs, y1 - y0), Vector2(float(i + 1) / segs, y1 - y0), Vector2(float(i + 1) / segs, 0), Vector2(float(i) / segs, 0))
			if cap_key != "" and r_top > 0.001:
				var c := Vector3(cx, y1, cz)
				tri(cap_key, c, p10, p11, Vector3(0, 1, 0),
					Vector2(0.5, 0.5), Vector2(0.5 + 0.5 * cos(a1), 0.5 + 0.5 * sin(a1)), Vector2(0.5 + 0.5 * cos(a0), 0.5 + 0.5 * sin(a0)))

	func gable_roof(key: String, gable_key: String, x0: float, y0: float, z0: float, x1: float, y1: float, z1: float, ridge_along_x: bool = true, uv_scale: float = 6.0) -> void:
		var h := y1 - y0
		if ridge_along_x:
			var zc := (z0 + z1) * 0.5
			var dzc := zc - z0
			var r0 := Vector3(x0, y1, zc)
			var r1 := Vector3(x1, y1, zc)
			var a := Vector3(x0, y0, z0)
			var b := Vector3(x1, y0, z0)
			var c := Vector3(x1, y0, z1)
			var d := Vector3(x0, y0, z1)
			var nn := Vector3(0, dzc, -h).normalized()
			var ns := Vector3(0, dzc, h).normalized()
			var ux1 := (x1 - x0) / uv_scale
			quad(key, a, b, r1, r0, nn, Vector2(0, sqrt(dzc * dzc + h * h) / uv_scale), Vector2(ux1, sqrt(dzc * dzc + h * h) / uv_scale), Vector2(ux1, 0), Vector2(0, 0))
			quad(key, c, d, r0, r1, ns, Vector2(0, sqrt(dzc * dzc + h * h) / uv_scale), Vector2(ux1, sqrt(dzc * dzc + h * h) / uv_scale), Vector2(ux1, 0), Vector2(0, 0))
			tri(gable_key, d, a, r0, Vector3(-1, 0, 0), Vector2(0, 0), Vector2(1, 0), Vector2(0.5, 1))
			tri(gable_key, b, c, r1, Vector3(1, 0, 0), Vector2(0, 0), Vector2(1, 0), Vector2(0.5, 1))
		else:
			var xc := (x0 + x1) * 0.5
			var hx := xc - x0
			var r0 := Vector3(xc, y1, z0)
			var r1 := Vector3(xc, y1, z1)
			var a := Vector3(x0, y0, z0)
			var b := Vector3(x1, y0, z0)
			var c := Vector3(x1, y0, z1)
			var d := Vector3(x0, y0, z1)
			var nw := Vector3(-h, hx, 0).normalized()
			var ne := Vector3(h, hx, 0).normalized()
			var uz1 := (z1 - z0) / uv_scale
			var sl := sqrt(hx * hx + h * h) / uv_scale
			quad(key, d, a, r0, r1, nw, Vector2(0, sl), Vector2(uz1, sl), Vector2(uz1, 0), Vector2(0, 0))
			quad(key, b, c, r1, r0, ne, Vector2(0, sl), Vector2(uz1, sl), Vector2(uz1, 0), Vector2(0, 0))
			tri(gable_key, a, b, r0, Vector3(0, 0, -1), Vector2(0, 0), Vector2(1, 0), Vector2(0.5, 1))
			tri(gable_key, c, d, r1, Vector3(0, 0, 1), Vector2(0, 0), Vector2(1, 0), Vector2(0.5, 1))

	## Low polygon ellipsoid centered at c.
	func ellipsoid(key: String, c: Vector3, rx: float, ry: float, rz: float, segs: int = 8, rings: int = 5) -> void:
		for j in rings:
			var t0 := PI * float(j) / float(rings)
			var t1 := PI * float(j + 1) / float(rings)
			for i in segs:
				var a0 := TAU * float(i) / float(segs)
				var a1 := TAU * float(i + 1) / float(segs)
				var p00 := _sph(c, rx, ry, rz, t0, a0)
				var p01 := _sph(c, rx, ry, rz, t0, a1)
				var p10 := _sph(c, rx, ry, rz, t1, a0)
				var p11 := _sph(c, rx, ry, rz, t1, a1)
				var n := ((p00 + p11) * 0.5 - c)
				n = Vector3(n.x / (rx * rx), n.y / (ry * ry), n.z / (rz * rz)).normalized()
				# p00 (top) -> p10 -> p11 -> p01 clockwise seen from outside
				if j == 0:
					tri(key, p00, p10, p11, n, Vector2(0.5, 0), Vector2(0.5 + 0.5 * cos(a0), 0.5 + 0.5 * sin(a0)), Vector2(0.5 + 0.5 * cos(a1), 0.5 + 0.5 * sin(a1)))
				elif j == rings - 1:
					tri(key, p00, p10, p01, n, Vector2(0.5, 1), Vector2(0.5, 0.5), Vector2(0.5 + 0.5 * cos(a0), 0.5 + 0.5 * sin(a0)))
				else:
					quad(key, p00, p10, p11, p01, n, Vector2(0, 0), Vector2(0, 1), Vector2(1, 1), Vector2(1, 0))

	func _sph(c: Vector3, rx: float, ry: float, rz: float, theta: float, phi: float) -> Vector3:
		return Vector3(c.x + rx * sin(theta) * cos(phi), c.y + ry * cos(theta), c.z + rz * sin(theta) * sin(phi))

	func build() -> Dictionary:
		var meshes := {}
		for key in order:
			var s: SurfaceTool = streams[key]
			meshes[key] = s.commit()
		return meshes


## Counts triangles whose geometric (winding) front normal disagrees with the vertex normal.
static func count_bad_winding(mesh: ArrayMesh) -> int:
	var bad := 0
	for s in mesh.get_surface_count():
		var arr := mesh.surface_get_arrays(s)
		var verts: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
		var norms: PackedVector3Array = arr[Mesh.ARRAY_NORMAL]
		if norms.size() != verts.size():
			continue
		var i := 0
		while i + 2 < verts.size():
			var a := verts[i]
			var b := verts[i + 1]
			var c := verts[i + 2]
			var gn := (c - a).cross(b - a)
			if gn.length_squared() > 0.0000001:
				var vn := norms[i] + norms[i + 1] + norms[i + 2]
				if gn.normalized().dot(vn.normalized()) < 0.2:
					bad += 1
			i += 3
	return bad
