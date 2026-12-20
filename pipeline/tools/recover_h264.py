# Recover H.264 NALs from an mp4 whose moov was never written: read length-prefixed NALs in mdat, write Annex B with SPS/PPS from a reference.
import sys, struct
src, ref, out = sys.argv[1:4]
d = open(src, 'rb').read()
i = d.find(b'mdat') - 4
size = struct.unpack('>I', d[i:i+4])[0]
p = i + 16 if size == 1 else i + 8
hdr = open(ref, 'rb').read()  # annexb SPS+PPS
o = open(out, 'wb'); o.write(hdr); n = 0; idr = 0
while p + 4 <= len(d):
    L = struct.unpack('>I', d[p:p+4])[0]
    if L <= 0 or p + 4 + L > len(d): break
    nal = d[p+4:p+4+L]; t = nal[0] & 31
    if nal[0] & 0x80: break
    if t in (1, 5): n += 1
    if t == 5: idr += 1
    o.write(b'\x00\x00\x00\x01' + nal); p += 4 + L
print('slices', n, 'idr', idr, 'stopped at', p, 'of', len(d))
