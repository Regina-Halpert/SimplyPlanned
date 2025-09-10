// Get elements
const itemInput = document.getElementById('item-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('shopping-list');
const clearBtn = document.getElementById('clear-btn');

// Add item
addBtn.addEventListener('click', () => {
  const itemText = itemInput.value.trim();

  if (itemText !== '') {
    const li = document.createElement('li');

    const leftWrapper = document.createElement('div');
    leftWrapper.style.display = 'flex';
    leftWrapper.style.alignItems = 'center';
    leftWrapper.style.gap = '10px';
    leftWrapper.style.flex = '1';

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('checkbox');

    // Create span for item text
    const span = document.createElement('span');
    span.textContent = itemText;

    // Strike-through on checkbox toggle
    checkbox.addEventListener('change', () => {
      span.classList.toggle('checked');
    });

    leftWrapper.appendChild(checkbox);
    leftWrapper.appendChild(span);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.onclick = () => list.removeChild(li);

    // Append elements
    li.appendChild(leftWrapper);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    itemInput.value = '';
    itemInput.focus();
  }
});

// Clear all items
clearBtn.addEventListener('click', () => {
  list.innerHTML = '';
});
