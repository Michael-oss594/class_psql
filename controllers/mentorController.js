import mentorService from '../services/mentorService.js';

export const createMentor = async (req, res) => {
try {
    const { id, fullname, email, dob } = req.body;
    if (!id || !fullname || !email || !dob) {
        return res.status(400).json({ message: 'All fields are required' });
    };
    const newMentor = await mentorService.createMentor({ id, fullname, email, dob });
    return res.status(201).json({ message: 'User Created Successfully', newMentor });

} catch (error) {
    return res.status(500).json({ message: 'Server Error', error: error.message });
}
};

export const getAllMentors = async (req, res) => {
    try {
        const mentors = await mentorService.findAll();
        return res.status(200).json({ mentors });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export default { createMentor, getAllMentors };