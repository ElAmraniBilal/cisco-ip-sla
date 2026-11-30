"""BS.1770-4 integrated loudness (LUFS) and true peak (dBTP) for 48 kHz float audio, numpy/scipy only."""
import numpy as np
from scipy.signal import lfilter, resample_poly

def k_weight(x):
    b1, a1 = [1.53512485958697, -2.69169618940638, 1.19839281085285], [1.0, -1.69065929318241, 0.73248077421585]
    b2, a2 = [1.0, -2.0, 1.0], [1.0, -1.99004745483398, 0.99007225036621]
    return lfilter(b2, a2, lfilter(b1, a1, x, axis=-1), axis=-1)

def lufs(x, sr=48000):
    """x: (channels, n). Gated integrated loudness."""
    y = k_weight(x)
    blk, hop = int(0.4 * sr), int(0.1 * sr)
    z = np.array([[(y[c, i:i + blk] ** 2).mean() for i in range(0, y.shape[1] - blk + 1, hop)] for c in range(y.shape[0])])
    s = z.sum(0)
    L = -0.691 + 10 * np.log10(s + 1e-20)
    s = s[L > -70]
    if not len(s): return -np.inf
    rel = -0.691 + 10 * np.log10(s.mean()) - 10
    s = s[(-0.691 + 10 * np.log10(s)) > rel]
    return -0.691 + 10 * np.log10(s.mean())

def true_peak(x):
    up = resample_poly(x, 4, 1, axis=-1)
    return 20 * np.log10(np.abs(up).max() + 1e-20)
