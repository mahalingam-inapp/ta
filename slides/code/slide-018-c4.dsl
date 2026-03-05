workspace "Case Study Context" "C4 Context diagram: one system box, users, external systems, labelled relationships." {

    model {
        customer = person "Customer" "End user of the system"
        supportAgent = person "Support agent" "Handles support requests"
        paymentGateway = softwareSystem "Payment Gateway" "External payment provider"
        legacyCrm = softwareSystem "Legacy CRM" "External system we integrate with"

        orderingSystem = softwareSystem "Ordering System" "Accepts orders, manages catalog, coordinates fulfillment"

        customer -> orderingSystem "Submits order" "HTTPS"
        customer -> orderingSystem "Views order history"
        supportAgent -> orderingSystem "Looks up order status"
        orderingSystem -> paymentGateway "Sends payment request" "HTTPS"
        orderingSystem -> legacyCrm "Syncs customer data" "REST API"
    }

    views {
        systemContext orderingSystem "Context" "Context diagram: what the system does and who it interacts with"
    }
}
