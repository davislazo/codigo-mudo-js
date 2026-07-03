function x(a, b, c) {
    let d = b * 0.15;
    if (c === "SV") { // Comparación correcta
        return (a - d) + 13; // Ajuste fijo para SV
    } else {
        let res = a - d;
        return res;
    }
}

