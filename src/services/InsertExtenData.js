class InsertExtenData {
    constructor(database) {
        this.database = database;
    }

    async insertExten(extension, password, context, status, type, updatedby) {
        const query = `
            INSERT INTO extensions (extension, password, context, status, type, updatedby)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const values = [extension, password, context, status, type, updatedby];

        try {
            const [result] = await this.database.execute(query, values);
            return result.insertId; // Return the ID of the newly inserted record
        } catch (error) {
            console.error('Error inserting extension data:', error);
            throw new Error('Database operation failed');
        }
    }

    async updateExten(extensionId, updatedData) {
        const query = `
            UPDATE extensions
            SET extension = ?, password = ?, context = ?, status = ?, type = ?, updatedby = ?
            WHERE id = ?
        `;
        const values = [
            updatedData.extension,
            updatedData.password,
            updatedData.context,
            updatedData.status,
            updatedData.type,
            updatedData.updatedby,
            extensionId
        ];

        try {
            const [result] = await this.database.execute(query, values);
            return result.affectedRows; // Return the number of affected rows
        } catch (error) {
            console.error('Error updating extension data:', error);
            throw new Error('Database operation failed');
        }
    }
}

module.exports = InsertExtenData;