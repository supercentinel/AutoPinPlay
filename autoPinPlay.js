browser.tabs.onUpdated.addListener(() => {
  browser.storage.local.get("pinnedTabs").then(pTabs => {
    let pinnedTabs = new Map();

    if(pTabs.pinnedTabs != undefined) {
      console.log("initializing pinnedTabs");
      console.log(pTabs.pinnedTabs);
      pinnedTabs = pTabs.pinnedTabs;
    }

    browser.tabs.query({ audible: true, pinned: false }).then(tabs => {
      for (const tab of tabs) {
        if(!pinnedTabs.has(tab.id)) {

          browser.tabs.update(tab.id, { pinned: true });
          pinnedTabs.set(tab.id, tab.index);

          console.log("pinning tab:", tab.id);

          const pinnedTabsObj = { pinnedTabs };
          browser.storage.local.set(pinnedTabsObj);
        }
      }
    });

    browser.tabs.query({ audible: false, pinned: true }).then(tabs => {
      for (const tab of tabs) {
        if(pinnedTabs.has(tab.id)) {

          browser.tabs.update(tab.id, { pinned: false });
          browser.tabs.move(tab.id, { index: pinnedTabs.get(tab.id) });

          pinnedTabs.delete(tab.id);
          console.log("unpinning tab:", tab.id);

          const pinnedTabsObj = { pinnedTabs };
          browser.storage.local.set(pinnedTabsObj);
        }
      }
    });
  });
});
