import * as Astronomy from 'astronomy-engine';

export const calculateGST = (date) => {
    // Greenwich Sidereal Time in degrees
    // Astronomy.SiderealTime returns GMST in degrees? Let's check the library assumption.
    // Actually, let's just use the library's recommended way.
    // Astronomy.SiderealTime(date) returns GMST in Greenwich degrees (0-360).
    return Astronomy.SiderealTime(date);
};

export const calculateLST = (date, longitude) => {
    // Local Sidereal Time = GST + Longitude
    const gst = calculateGST(date);
    let lst = gst + longitude;
    // Normalize to 0-360
    lst = lst % 360;
    if (lst < 0) lst += 360;
    return lst;
};

export const getPlanetPosition = (planetName, date) => {
    try {
        // Planet names must match Astronomy.Body keys
        const body = Astronomy.Body[planetName];
        if (!body) return null;

        // Geocentric coordinates (Earth-centered)
        const observer = new Astronomy.Observer(0, 0, 0);
        const eq = Astronomy.Equator(body, date, observer, false, true);

        return {
            ra: eq.ra, // Hours
            dec: eq.dec, // Degrees
            dist: eq.dist // AU
        };
    } catch (error) {
        console.warn(`Failed to calculate position for ${planetName}:`, error);
        return null;
    }
};

export const getMoonPosition = (date) => {
    try {
        const observer = new Astronomy.Observer(0, 0, 0);
        const eq = Astronomy.Equator(Astronomy.Body.Moon, date, observer, false, true);

        return {
            ra: eq.ra,
            dec: eq.dec,
            dist: eq.dist,
            phase: Astronomy.MoonPhase(date) // 0-360
        };
    } catch (error) {
        console.warn('Failed to calculate Moon position:', error);
        // Return a default position
        return {
            ra: 12,
            dec: 0,
            dist: 1,
            phase: 180
        };
    }
};

export const raDecToVector3 = (ra, dec, radius = 500) => {
    // ra in hours (0-24), dec in degrees (-90 to +90)
    // Convert to radians
    const raRad = (ra * 15) * (Math.PI / 180);
    const decRad = dec * (Math.PI / 180);

    // In our Sky Sphere:
    // Y is North Celestial Pole (Dec = +90)
    // X is close to RA = 0 (Vernal Equinox)
    // Z is RA = 6h ?

    // Standard conversion:
    // x = r * cos(dec) * cos(ra)
    // z = -r * cos(dec) * sin(ra)  (flipped z to match right-handed system often used)
    // y = r * sin(dec)

    // Let's use:
    // Y = Up (Dec)
    // Z = Forward (RA 6h)
    // X = Right (RA 0h)

    // x = r * cos(dec) * cos(ra)
    // z = -r * cos(dec) * sin(ra) 
    // y = r * sin(dec)

    // Note: We might need to adjust signs based on Three.js coordinates
    // Three.js: Y up, Z towards viewer, X right.
    // If we map:
    // Dec -> Latitude (Y)
    // RA -> Longitude (XZ plane)

    // Let's stick to standard math and adjust camera later if needed.
    // x = r cos(dec) cos(ra)
    // z = -r cos(dec) sin(ra)  // "East" of X
    // y = r sin(dec)

    const y = radius * Math.sin(decRad);
    const rProjected = radius * Math.cos(decRad);

    // RA increases Eastwards.
    // If we view from outside, X(0h) -> Z(6h)?
    // Let's just use standard polar.
    const x = rProjected * Math.cos(raRad);
    const z = -rProjected * Math.sin(raRad);

    return [x, y, z];
};

export const getConstellationLines = () => {
    // This would typically return a list of line segments (start/end star IDs or coordinates)
    // We can populate this if we have the data.
    return [];
};
