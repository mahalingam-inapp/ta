workspace "Ordering System" "C4 model: four levels — Context, Container, Component, Code." {

    model {
        # Context: system as a single box; users and external systems
        customer = person "Customer" "Places orders and views history"
        paymentGateway = softwareSystem "Payment Gateway" "Processes payments"
        orderingSystem = softwareSystem "Ordering System" "Accepts orders and coordinates fulfillment"

        customer -> orderingSystem "Submits order" "HTTPS"
        orderingSystem -> paymentGateway "Sends payment request" "HTTPS"

        # Container: applications and data stores inside the system
        webApi = container "Web API" "REST API" "Node.js"
        orderService = container "Order Service" "Business logic" "Java"
        ordersDb = container "Orders DB" "Stores orders" "PostgreSQL"

        orderingSystem -> webApi "Receives requests"
        webApi -> orderService "Calls"
        orderService -> ordersDb "Reads/writes"

        # Component (inside Order Service) — add with container "Order Service" { component "Order API" ... }
        # Code level — optional; usually omitted from architecture docs
    }

    views {
        systemContext orderingSystem "Context" "Context diagram: system boundary and externals"
        container orderingSystem "Containers" "Container diagram: applications and data stores"
    }
}
