Feature: Ecommerce validations

  Scenario: Placing the Order
    Given a login to ecommerce application with "anshika@gmail.com" and "Iamking@000"
    When add "zara coat 4" to cart
    Then verify "zara coat 4" is displayed in cart
    When Enter valid details and place the order 
    Then verify order is present in OrderHistory