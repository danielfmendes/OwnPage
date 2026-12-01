Feature: Registration

  Scenario: Erfolgreiche Registrierung
    Given ich bin auf der Login-Seite
    When ich klicke auf den Registrieren-Button
    And ich gebe "test.user@example.com", "test" und "Test User" ein
    And ich klicke auf den Save-Button
    Then sollte ich die Startseite nach "register" sehen
    And ich überprüfe, ob "Test User" und "test.user@example.com" angezeigt werden