async function switchTab(direction) {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const current = tabs.find(t => t.active);
    const currentIndex = tabs.indexOf(current);
    const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
    chrome.tabs.update(tabs[nextIndex].id, { active: true });
}

chrome.commands.onCommand.addListener((command) => {
    if (command === 'next-tab') switchTab(1);
    if (command === 'prev-tab') switchTab(-1);
});
