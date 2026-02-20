import axios from 'axios';
import Conf from 'conf';

const config = new Conf({ projectName: 'ktmcp-zoom' });

export class ZoomAPI {
  constructor() {
    this.baseURL = config.get('baseURL') || process.env.ZOOM_BASE_URL || 'https://api.zoom.us/v2';
    this.apiKey = config.get('apiKey') || process.env.ZOOM_API_KEY;
    this.apiSecret = config.get('apiSecret') || process.env.ZOOM_API_SECRET;
  }

  getHeaders() {
    if (!this.apiKey) {
      throw new Error('API key not configured. Run: zoom config set apiKey YOUR_KEY');
    }
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    };
  }

  async request(method, endpoint, data = null, params = null) {
    try {
      const response = await axios({
        method,
        url: `${this.baseURL}${endpoint}`,
        headers: this.getHeaders(),
        data,
        params
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(`Zoom API Error: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
      }
      throw error;
    }
  }

  // Meetings
  async listMeetings(userId = 'me', params = {}) {
    return this.request('GET', `/users/${userId}/meetings`, null, params);
  }

  async getMeeting(meetingId) {
    return this.request('GET', `/meetings/${meetingId}`);
  }

  async createMeeting(userId = 'me', meetingData) {
    return this.request('POST', `/users/${userId}/meetings`, meetingData);
  }

  async updateMeeting(meetingId, meetingData) {
    return this.request('PATCH', `/meetings/${meetingId}`, meetingData);
  }

  async deleteMeeting(meetingId) {
    return this.request('DELETE', `/meetings/${meetingId}`);
  }

  // Users
  async listUsers(params = {}) {
    return this.request('GET', '/users', null, params);
  }

  async getUser(userId) {
    return this.request('GET', `/users/${userId}`);
  }

  async createUser(userData) {
    return this.request('POST', '/users', userData);
  }

  // Webinars
  async listWebinars(userId = 'me', params = {}) {
    return this.request('GET', `/users/${userId}/webinars`, null, params);
  }

  async getWebinar(webinarId) {
    return this.request('GET', `/webinars/${webinarId}`);
  }

  async createWebinar(userId = 'me', webinarData) {
    return this.request('POST', `/users/${userId}/webinars`, webinarData);
  }

  // Recordings
  async listRecordings(userId = 'me', params = {}) {
    return this.request('GET', `/users/${userId}/recordings`, null, params);
  }

  async getMeetingRecordings(meetingId) {
    return this.request('GET', `/meetings/${meetingId}/recordings`);
  }

  async deleteRecording(meetingId, recordingId) {
    return this.request('DELETE', `/meetings/${meetingId}/recordings/${recordingId}`);
  }
}

export const api = new ZoomAPI();
