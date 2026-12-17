let iteration = 0
// const uploadButton = document.querySelector('.upload-button')
let currentLocation = ''
const formElement = document.querySelector('.upload-form')
formElement.setAttribute('action', '/upload?/public')
const uploadButton = document.querySelector('.upload-btn')
const fileInput = document.querySelector('.fileinput')
let uploadFileName = ''
fileInput.addEventListener('change', ()=>{
	 uploadFileName = fileInput.files[0].name;
	//  console.log(uploadFileName);
})
async function loadDirectory(path = '/files') {
	console.log(path);
	currentLocation = path.replace('/files', '')
	const res = await fetch(path)
	const folderData = await res.json()
	const div = document.querySelector('.files')
	div.replaceChildren()

	for (const key in folderData) {
		const parentAnchor = document.createElement('div')
		parentAnchor.classList.add('parentAnchor')

		const anchor = document.createElement('div');
		anchor.classList.add('anchor')
		parentAnchor.appendChild(anchor)

		const previewButton = document.createElement('button')
		previewButton.classList.add('btn')
		previewButton.classList.add('preview-btn')
		previewButton.textContent = 'preview'
		parentAnchor.appendChild(previewButton)

		const deleteButton = document.createElement('button')
		deleteButton.textContent = 'delete'
		deleteButton.classList.add('btn')
		deleteButton.classList.add('delete-btn')
		parentAnchor.appendChild(deleteButton)
		
		const downloadButton = document.createElement('button')
		downloadButton.classList.add('btn')
		downloadButton.classList.add('preview-btn')
		downloadButton.textContent = 'Download'
		
		const renameButton = document.createElement('button')
		renameButton.classList.add('btn')
		renameButton.textContent = 'rename'
		parentAnchor.appendChild(renameButton)

		previewButton.addEventListener('click', (el) => {
			anchor.click()
		})

		anchor.textContent = folderData[key].name;

		// Assume fileItem is created inside your loop



renameButton.addEventListener('click', () => {

    // Create input
    const input = document.createElement('input');
    input.type = 'text';
    input.value = anchor.textContent;

    // Create save button
    const saveButton = document.createElement('button');
    saveButton.textContent = 'Save';
	saveButton.classList.add('btn')

    // Replace anchor with input
    anchor.replaceWith(input);

    // Hide existing buttons
    renameButton.style.display = 'none';
    previewButton.style.display = 'none';
    downloadButton.style.display = 'none';
	deleteButton.style.display = 'none'

    // Add save button
    parentAnchor.appendChild(saveButton);

    input.focus();
    input.select();

    saveButton.addEventListener('click', () => {

        const newName = input.value.trim();

        if (!newName) {
            input.focus();
            return;
        }

        // Update existing anchor
        anchor.textContent = newName;

        // Restore anchor
        input.replaceWith(anchor);

        // Remove save button
        saveButton.remove();

        // Restore previous buttons
        renameButton.style.display = '';
        previewButton.style.display = '';
        downloadButton.style.display = '';
		fetch(path.replace('/files', '')+ '/' + folderData[key].name + '/?rename?'+ newName)
    });

});
		if (folderData[key].type == 'file') {
			deleteButton.addEventListener('click', async (el) => {
				const filePath = path.replace('/files', '')
				const filePathToDelete = `${'/delete?' + filePath + '/' + folderData[key].name}`
				anchor.parentElement.remove()
				await fetch(filePathToDelete)
			})
			parentAnchor.appendChild(downloadButton)
			downloadButton.addEventListener('click', async () => {
				const filePath = path.replace('/files', '')
				const filePathToDownload = `${'/download?' + filePath + '/' + folderData[key].name}`
				window.location.href = filePathToDownload
			})

			anchor.addEventListener('click', (el) => {
				const filePath = path.replace('/files', '')
				window.location.href = `${filePath + '/' + folderData[key].name}`
			})
		}
		else {
			deleteButton.addEventListener('click', async (el) => {
				const filePath = path.replace('/files', '')
				const filePathToDelete = `${'/delete?dir?' + filePath + '/' + folderData[key].name}`
				anchor.parentElement.remove()
				await fetch(filePathToDelete)
			})
			anchor.addEventListener('click', (el) => {
				path = `${path + '/' + folderData[key].name}`
				loadDirectory(path)
			})
		}

		div.appendChild(parentAnchor)
	}
}

loadDirectory()
uploadButton.addEventListener('click', ()=>{
	formElement.setAttribute('action', currentLocation + '/?upload?' + uploadFileName)
})