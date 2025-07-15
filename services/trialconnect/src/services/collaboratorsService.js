module.exports.getCollaborators = function getCollaborators(req, res) {
    // Get query parameter
    const diseaseFilter = req.query.disease_area;

    if (diseaseFilter.length > 50){
        return res.status(400).send({ message: 'Disease area filter is too long' });
    }
    
    // Support comma-separated or repeated disease_area values
    let filters = [];
    if (diseaseFilter) {
        if (Array.isArray(diseaseFilter)) {
            filters = diseaseFilter.map(f => f.toLowerCase());
        } else {
            filters = diseaseFilter.split(',').map(f => f.trim().toLowerCase());
        }
    }

    // display filters for debugging
    console.log('Filters applied:', filters);

    let results = collaborators;
    if (filters.length > 0) {
        // Select labs having at least one matching filter
        results = collaborators.filter(lab =>
            lab.disease_specialties.some(specialty =>
                filters.some(filter => specialty.toLowerCase().includes(filter))
            )
        );
    }

    // display collaborators found, using the lab_id for clarity
    console.log('Collaborators found:', results.map(lab => lab.lab_id));

    res.set('Content-Type', 'application/json');
    if (results.length === 0) {
        const message = filters.length > 0
            ? `No collaborators found for disease area(s): ${filters.join(', ')}`
            : 'No collaborators available';
        res.status(404).send({ message });
    } else {
        res.status(200).send(results);
    }
};