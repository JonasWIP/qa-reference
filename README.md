# QA reference page

A tiny static page used as the target of automated browser tests. It stores nothing and has no forms.

Expected behaviour: *Erhöhen* adds one, *Zurücksetzen* returns the counter to 0, *Hinweis anzeigen* reveals a sentence, *Hilfe* opens a second page.

**One fault is deliberate:** *Zurücksetzen* does not update the visible counter. A correct test run reports exactly this case as failed and the others as passed.
