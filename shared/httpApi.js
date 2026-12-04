/** @param {string | undefined} [token] @param {string} [baseUrl] */
export function createHttpApi(token, baseUrl = '') {
  async function request(path, method = 'GET', body) {
    let response;
    try {
      response = await fetch(baseUrl + path, { method, headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) }, ...(body && { body: JSON.stringify(body) }) });
    } catch { throw new Error('Não foi possível conectar ao servidor. Verifique sua conexão.'); }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.erro || 'Não foi possível concluir a operação.');
      error.status = response.status; throw error;
    }
    return data;
  }
  return {
    list: resource => request(`/${resource}`),
    recipeDetails: id => request(`/receitas/${encodeURIComponent(id)}`),
    prescription: code => request(`/receitas/codigo/${encodeURIComponent(code)}`),
    create: (resource, body) => request(`/${resource}`, 'POST', body),
    update: (resource, id, body) => request(`/${resource}/${id}`, 'PUT', body),
    cancel: id => request(`/receitas/${id}`, 'DELETE'),
    login: (body, perfil = 'medico') => request(`/${perfil === 'farmaceutico' ? 'farmaceuticos' : 'medicos'}/login`, 'POST', body),
    register: (body, perfil = 'medico') => request(`/${perfil === 'farmaceutico' ? 'farmaceuticos' : 'medicos'}`, 'POST', body),
  };
}
