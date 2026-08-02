const API_URL = "http://127.0.0.1:8000";



export async function getProjects(){

    const response = await fetch(
        `${API_URL}/projects`
    );

    return await response.json();

}



export async function getProject(id){

    const response = await fetch(
        `${API_URL}/projects/${id}`
    );

    return await response.json();

}



export async function createProject(project){

    const response = await fetch(
        `${API_URL}/projects`,
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(project)

        }
    );


    return await response.json();

}



export async function updateScript(id, script){

    const response = await fetch(
        `${API_URL}/projects/${id}/script`,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                script:script
            })
        }
    );


    return await response.json();

}

export async function updateVoice(id, voice){


    const response = await fetch(
        `${API_URL}/projects/${id}/voice`,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                voice:voice
            })
        }
    );


    return response.json();

}


export async function updateStoryboard(id, storyboard){


    const response = await fetch(
        `${API_URL}/projects/${id}/storyboard`,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                storyboard: storyboard
            })
        }
    );


    return response.json();

}



export async function deleteProject(id){

    const response = await fetch(
        `${API_URL}/projects/${id}`,
        {
            method:"DELETE"
        }
    );


    return await response.json();

}

   