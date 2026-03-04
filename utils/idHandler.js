module.exports = {
    genID: function (data) {
        // handle numeric IDs as well as string prefixes like 'r1', 'u5', etc.
        if (!data || data.length === 0) {
            return 1;
        }
        const firstId = data[0].id;
        if (typeof firstId === 'string') {
            // extract prefix (non-digits) and numeric parts
            const ids = data.map(e => {
                const n = parseInt(e.id.replace(/\D/g, ''), 10);
                return isNaN(n) ? 0 : n;
            });
            const max = Math.max(...ids);
            const prefix = firstId.replace(/\d/g, '');
            return prefix + (max + 1);
        } else {
            const ids = data.map(e => Number.parseInt(e.id, 10));
            return Math.max(...ids) + 1;
        }
    },
    getItemById: function (id, data) {
        let result = data.filter(
            function (e) {
                return e.id == id
            }
        )
        console.log(result);
        if (result.length) {
            return result[0];
        }
        return false;
    }
}