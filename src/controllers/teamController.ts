import { Request, Response } from 'express';
import pool from '../config/database';

export const createTeam = async (req: Request, res: Response) => {
  try {
    const { tournament_id, name, abbreviation, logo_url } = req.body;
    
    const result = await pool.query(
      'INSERT INTO teams (tournament_id, name, abbreviation, logo_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [tournament_id, name, abbreviation, logo_url]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getTeamsByTournament = async (req: Request, res: Response) => {
  try {
    const { tournament_id } = req.params;
    const result = await pool.query('SELECT * FROM teams WHERE tournament_id = $1', [tournament_id]);
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getTeamById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM teams WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateTeam = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, abbreviation, logo_url } = req.body;
    
    const result = await pool.query(
      'UPDATE teams SET name = COALESCE($1, name), abbreviation = COALESCE($2, abbreviation), logo_url = COALESCE($3, logo_url), updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *',
      [name, abbreviation, logo_url, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteTeam = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    await pool.query('DELETE FROM teams WHERE id = $1', [id]);
    res.status(200).json({ message: 'Team deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};